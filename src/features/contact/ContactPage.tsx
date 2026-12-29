import Snackbar from '@mui/material/Snackbar';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import { useState, type FormEvent } from 'react';
import { JsonLd } from '~/components/ui/JsonLd';
import { PillButton } from '~/components/ui/PillButton';
import { SocialLinks } from '~/components/ui/SocialLinks';
import { profile } from '~/content/profile';
import { breadcrumbSchema, contactPageSchema } from '~/lib/seo';
import '~/features/contact/ContactPage.css';

const projectTypes = ['SaaS platform', 'POS / commerce', 'Website', 'Something else'] as const;

type FormErrors = {
  name?: string;
  email?: string;
  message?: string;
};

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

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [toast, setToast] = useState<string | null>(null);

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

      <header className="page-head">
        <div className="container">
          <h1 className="display-s">Tell me what you&rsquo;re building.</h1>
          <p className="lead">Share a few lines and I&rsquo;ll reply with a clear next step.</p>
        </div>
      </header>

      <section className="section" aria-labelledby="contact-title">
        <div className="container">
          <div className="section-head">
            <h2 id="contact-title" className="section-title">
              Start a project brief
            </h2>
            <p className="small contact-form__note">
              This opens a ready-to-send email draft in your mail app. Nothing is stored here.
            </p>
          </div>

          <div className="contact-details">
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
            Helpful to include: what you&rsquo;re building, a rough timeline, and any links.
          </p>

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
                onChange={(_event, value: string | null) => setProjectType(value)}
                aria-labelledby="project-type-label"
              >
                {projectTypes.map((type) => (
                  <ToggleButton key={type} value={type}>
                    {type}
                  </ToggleButton>
                ))}
              </ToggleButtonGroup>
            </div>

            <div className="field">
              <label className="field__label" htmlFor="contact-message">
                About the project *
              </label>
              <TextField
                id="contact-message"
                name="message"
                multiline
                minRows={4}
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
