import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent } from 'react';
import { RevealGroup, RevealItem, RevealText } from '~/components/motion/Reveal';
import { JsonLd } from '~/components/ui/JsonLd';
import { PageHero } from '~/components/ui/PageHero';
import { PillButton } from '~/components/ui/PillButton';
import { SocialLinks } from '~/components/ui/SocialLinks';
import { profile, projectTypes } from '~/content/profile';
import { breadcrumbSchema, contactPageSchema } from '~/lib/seo';
import '~/features/contact/ContactPage.css';

type ContactPageProps = {
  initialTopic?: string;
};

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

type CopyFeedback = 'idle' | 'copied' | 'failed';

const projectTypeLabels = projectTypes.map((type) => type.label);

/** Keep older shared links working after the service list was expanded. */
const topicAliases: Record<string, string> = {
  'AI automation': 'AI workflow',
  'AI workflow automation': 'AI workflow',
  'App cleanup & rescue': 'Vibe code rescue',
  'Vibecoded app rescue': 'Vibe code rescue',
  'New product build': 'Full-stack build',
  'UI/UX design': 'Something else',
};

function resolveTopic(topic?: string): string | null {
  if (!topic) return null;
  if (projectTypeLabels.includes(topic as (typeof projectTypeLabels)[number])) return topic;
  return topicAliases[topic] ?? null;
}

const emptySubscribe = () => () => {};

/**
 * False during SSR and hydration, true once React is running on the client.
 * Lets URL-driven prefills apply after hydration without mismatching the
 * prerendered HTML for `/contact`.
 */
function useHydrated(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
}

function buildMailto({
  name,
  email,
  projectType,
  message,
}: {
  name: string;
  email: string;
  projectType: string | null;
  message: string;
}): string {
  const subject = `Project enquiry from ${name}`;
  const body = [
    'Hi Ridho,',
    '',
    message,
    '',
    '---',
    `Name: ${name}`,
    `Email: ${email}`,
    ...(projectType ? [`Project type: ${projectType}`] : []),
  ].join('\n');

  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ContactPage({ initialTopic }: ContactPageProps) {
  const hydrated = useHydrated();
  const requestedTopic = hydrated ? resolveTopic(initialTopic) : null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [manualType, setManualType] = useState<{ value: string | null } | null>(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [toast, setToast] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState<CopyFeedback>('idle');
  const copyResetRef = useRef<number | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);
  const projectType = manualType ? manualType.value : requestedTopic;

  useEffect(
    () => () => {
      if (copyResetRef.current !== null) window.clearTimeout(copyResetRef.current);
    },
    [],
  );

  const showCopyFeedback = (feedback: Exclude<CopyFeedback, 'idle'>) => {
    if (copyResetRef.current !== null) window.clearTimeout(copyResetRef.current);
    setCopyFeedback(feedback);
    copyResetRef.current = window.setTimeout(
      () => {
        copyResetRef.current = null;
        setCopyFeedback('idle');
      },
      feedback === 'copied' ? 2200 : 3600,
    );
  };

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(profile.email);
      showCopyFeedback('copied');
    } catch {
      try {
        const area = document.createElement('textarea');
        area.value = profile.email;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.opacity = '0';
        document.body.appendChild(area);
        area.select();
        const copied = document.execCommand('copy');
        area.remove();
        showCopyFeedback(copied ? 'copied' : 'failed');
      } catch {
        showCopyFeedback('failed');
      }
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) nextErrors.name = 'Please tell me your name.';
    if (!trimmedEmail) {
      nextErrors.email = 'Please add an email address so I can reply.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'That email address looks incomplete. Please check it.';
    }
    if (!trimmedMessage) {
      nextErrors.message = 'A sentence or two about the project is plenty.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setToast('Please fix the highlighted fields.');
      const firstInvalid = nextErrors.name
        ? nameInputRef.current
        : nextErrors.email
          ? emailInputRef.current
          : messageInputRef.current;
      window.requestAnimationFrame(() => firstInvalid?.focus());
      return;
    }

    const href = buildMailto({
      name: trimmedName,
      email: trimmedEmail,
      projectType,
      message: trimmedMessage,
    });
    window.location.href = href;
    setToast('Opening your email app with the brief ready to send.');
  };

  return (
    <main id="main" tabIndex={-1}>
      <JsonLd
        data={[
          contactPageSchema(),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Contact', path: '/contact' },
          ]),
        ]}
      />

      <PageHero
        title={<>Tell me what&rsquo;s slowing you down.</>}
        lead={<>Share a few lines and I&rsquo;ll reply with a clear next step.</>}
        illustration="hero-contact"
      />

      <section className="contact-section" aria-labelledby="contact-title">
        <RevealGroup className="container contact-layout" stagger={0.06}>
          <aside className="contact-aside" aria-label="Contact details">
            <div className="contact-aside__intro">
              <RevealText as="h2" id="contact-title" className="section-title">
                Start with a few lines.
              </RevealText>
              <RevealText as="p" className="small contact-aside__note">
                This opens a ready-to-send email draft. Nothing is stored here.
              </RevealText>
            </div>

            <RevealItem className="contact-direct">
              <p className="small contact-direct__label">Prefer email?</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <div className="contact-details__actions">
                <PillButton
                  tone="outline"
                  className="contact-copy"
                  data-state={copyFeedback}
                  onClick={handleCopyEmail}
                >
                  <span className="contact-copy__labels">
                    <span
                      className="contact-copy__label contact-copy__label--idle"
                      aria-hidden={copyFeedback !== 'idle'}
                    >
                      Copy email
                    </span>
                    <span
                      className="contact-copy__label contact-copy__label--copied"
                      aria-hidden={copyFeedback !== 'copied'}
                    >
                      Copied!
                    </span>
                    <span
                      className="contact-copy__label contact-copy__label--failed"
                      aria-hidden={copyFeedback !== 'failed'}
                    >
                      Copy failed
                    </span>
                  </span>
                </PillButton>
                <span className="visually-hidden" role="status" aria-live="polite">
                  {copyFeedback === 'copied'
                    ? 'Email copied to clipboard.'
                    : copyFeedback === 'failed'
                      ? 'Could not copy automatically. Select the email address instead.'
                      : ''}
                </span>
                <SocialLinks />
              </div>
            </RevealItem>

            <RevealText as="p" className="small contact-help">
              Helpful to include: what is slowing you down, a rough timeline, and links to anything
              that already exists.
            </RevealText>
          </aside>

          <form
            className="contact-form"
            action={`mailto:${profile.email}`}
            method="post"
            encType="text/plain"
            aria-label="Project enquiry form"
            onSubmit={handleSubmit}
            noValidate
          >
            <p className="small contact-form__required-note">Fields marked with * are required.</p>
            <div className="contact-form__row">
              <RevealItem className="field">
                <label className="field__label" htmlFor="contact-name">
                  Your name <span aria-hidden="true">*</span>
                </label>
                <TextField
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  inputRef={nameInputRef}
                  fullWidth
                  required
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  error={Boolean(errors.name)}
                  helperText={errors.name}
                />
              </RevealItem>
              <RevealItem className="field">
                <label className="field__label" htmlFor="contact-email">
                  Email address <span aria-hidden="true">*</span>
                </label>
                <TextField
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  inputRef={emailInputRef}
                  slotProps={{
                    htmlInput: {
                      inputMode: 'email',
                      autoCapitalize: 'none',
                      autoCorrect: 'off',
                      spellCheck: false,
                    },
                  }}
                  fullWidth
                  required
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  error={Boolean(errors.email)}
                  helperText={errors.email}
                />
              </RevealItem>
            </div>

            <RevealItem className="contact-form__type">
              <p className="field__label" id="project-type-label">
                What do you need? (optional)
              </p>
              <ToggleButtonGroup
                exclusive
                value={projectType}
                onChange={(_event, value: string | null) => setManualType({ value })}
                aria-labelledby="project-type-label"
              >
                {projectTypes.map((type) => (
                  <ToggleButton key={type.id} value={type.label}>
                    {type.label}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
              {requestedTopic && manualType === null ? (
                <p className="small contact-form__preselect">
                  Prefilled from the service you tapped. Change it if you like.
                </p>
              ) : null}
            </RevealItem>

            <RevealItem className="field">
              <label className="field__label" htmlFor="contact-message">
                About the project <span aria-hidden="true">*</span>
              </label>
              <TextField
                id="contact-message"
                name="message"
                multiline
                minRows={5}
                inputRef={messageInputRef}
                fullWidth
                required
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                error={Boolean(errors.message)}
                helperText={errors.message}
              />
            </RevealItem>

            <RevealItem className="contact-form__submit-row">
              <PillButton type="submit" className="contact-form__submit">
                Open email draft
              </PillButton>
            </RevealItem>
          </form>
        </RevealGroup>
      </section>

      <Snackbar
        open={Boolean(toast)}
        autoHideDuration={4200}
        onClose={() => setToast(null)}
        message={toast ?? ''}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </main>
  );
}
