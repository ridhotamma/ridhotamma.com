import { PillButton } from '~/components/ui/PillButton';
import { PillLink } from '~/components/ui/PillLink';
import '~/features/not-found/StatusPage.css';

export function NotFoundPage() {
  return (
    <main id="main" tabIndex={-1} className="status-page">
      <div className="container status-page__inner">
        <h1 className="display-s">Page not found.</h1>
        <p className="lead">The link may be old, or the page has moved.</p>
        <div className="status-page__actions">
          <PillLink to="/" className="pill--responsive">
            Back home
          </PillLink>
          <PillLink to="/projects" tone="outline" className="pill--responsive">
            All projects
          </PillLink>
        </div>
      </div>
    </main>
  );
}

type ErrorPageProps = {
  onRetry: () => void;
};

export function ErrorPage({ onRetry }: ErrorPageProps) {
  return (
    <main id="main" tabIndex={-1} className="status-page">
      <div className="container status-page__inner">
        <h1 className="display-s">Something went wrong.</h1>
        <p className="lead">This page didn&rsquo;t load as expected. Try again.</p>
        <div className="status-page__actions">
          <PillButton onClick={onRetry} className="pill--responsive">
            Try again
          </PillButton>
          <PillLink to="/" tone="outline" className="pill--responsive">
            Back home
          </PillLink>
        </div>
      </div>
    </main>
  );
}
