import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useState, useSyncExternalStore, type FormEvent } from 'react';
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

const projectTypeLabels = projectTypes.map((type) => type.label);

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
  const requestedTopic =
    hydrated &&
    initialTopic &&
    projectTypeLabels.includes(initialTopic as (typeof projectTypeLabels)[number])
      ? initialTopic
      : null;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [manualType, setManualType] = useState<{ value: string | null } | null>(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [toast, setToast] = useState<string | null>(null);
  const projectType = manualType ? manualType.value : requestedTopic;

  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard API unavailable');
      await navigator.clipboard.writeText(profile.email);
      setToast(`Email copied: ${profile.email}`);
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
        setToast(
          copied
            ? `Email copied: ${profile.email}`
            : `Could not copy automatically. Email: ${profile.email}`,
        );
      } catch {
        setToast(`Could not copy automatically. Email: ${profile.email}`);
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
    <main id="main">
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
        <div className="container contact-layout">
          <aside className="contact-aside" aria-label="Contact details">
            <div className="contact-aside__intro">
              <h2 id="contact-title" className="section-title">
                Start with a few lines.
              </h2>
              <p className="small contact-aside__note">
                This opens a ready-to-send email draft. Nothing is stored here.
              </p>
            </div>

            <div className="contact-direct">
              <p className="small contact-direct__label">Prefer email?</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <div className="contact-details__actions">
                <PillButton tone="outline" onClick={handleCopyEmail}>
                  Copy email
                </PillButton>
                <SocialLinks />
              </div>
            </div>

            <p className="small contact-help">
              Helpful to include: what is slowing you down, a rough timeline, and links to anything
              that already exists.
            </p>
          </aside>

          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <div className="contact-form__row">
              <div className="field">
                <label className="field__label" htmlFor="contact-name">
                  Your name *
                </label>
                <TextField
                  id="contact-name"
                  name="name"
                  autoComplete="name"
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
              </div>
              <div className="field">
                <label className="field__label" htmlFor="contact-email">
                  Email address *
                </label>
                <TextField
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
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
              </div>
            </div>

            <div className="contact-form__type">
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
            </div>

            <div className="field">
              <label className="field__label" htmlFor="contact-message">
                About the project *
              </label>
              <TextField
                id="contact-message"
                name="message"
                multiline
                minRows={5}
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
            </div>

            <PillButton type="submit" className="contact-form__submit">
              Open email draft
            </PillButton>
          </form>
        </div>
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
