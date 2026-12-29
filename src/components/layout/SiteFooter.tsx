import { Link } from '@tanstack/react-router';
import { profile } from '~/content/profile';
import '~/components/layout/SiteFooter.css';

const exploreLinks = [
  { to: '/projects', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

const elsewhereLinks = [
  { href: profile.githubUrl, label: 'GitHub' },
  { href: profile.linkedinUrl, label: 'LinkedIn' },
  { href: profile.resumeUrl, label: 'Résumé' },
  { href: `mailto:${profile.email}`, label: 'Email' },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" className="wordmark site-footer__wordmark" aria-label="Ridho Tamma, home">
              <img
                src="/brand/r-mark.png"
                alt=""
                width={32}
                height={32}
                className="wordmark__mark"
                aria-hidden="true"
              />
              <span>Ridho Tamma</span>
            </Link>
            <p className="small">
              Full-stack developer in Karawang, Indonesia. Currently at Olsera.{' '}
              {profile.availability}.
            </p>
          </div>

          <div className="site-footer__side">
            <nav className="site-footer__nav" aria-label="Footer">
              {exploreLinks.map((link) => (
                <Link key={link.to} to={link.to}>
                  {link.label}
                </Link>
              ))}
            </nav>
            <ul className="site-footer__links">
              {elsewhereLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {year} Ridho Tamma</p>
          <p>TanStack Start, Material UI, TypeScript</p>
        </div>
      </div>
    </footer>
  );
}
