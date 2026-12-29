import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import { Link } from '@tanstack/react-router';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { PillLink } from '~/components/ui/PillLink';
import { Wordmark } from '~/components/ui/Wordmark';
import { profile } from '~/content/profile';
import '~/components/layout/SiteHeader.css';

const navLinks = [
  { to: '/projects', label: 'Work' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const closeMenu = () => setOpen(false);

  return (
    <>
      <header className="site-header">
        <div className="container site-header__inner">
          <Wordmark />

          <nav className="site-nav" aria-label="Primary">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="site-nav__link"
                activeProps={{ className: 'site-nav__link is-active', 'aria-current': 'page' }}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="site-header__actions">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-header__resume"
            >
              Résumé
            </a>
            <PillLink to="/contact" className="site-header__talk">
              Let&rsquo;s talk
            </PillLink>

            <IconButton
              className="site-header__menu"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              <Menu size={22} strokeWidth={1.75} aria-hidden="true" />
            </IconButton>
          </div>
        </div>
      </header>

      <Drawer
        anchor="top"
        open={open}
        onClose={closeMenu}
        slotProps={{ paper: { className: 'mobile-menu__paper' } }}
      >
        <div className="mobile-menu" id="mobile-menu">
          <div className="mobile-menu__top">
            <Wordmark onClick={closeMenu} />
            <IconButton className="icon-button" onClick={closeMenu} aria-label="Close menu">
              <X size={22} strokeWidth={1.75} aria-hidden="true" />
            </IconButton>
          </div>

          <nav className="mobile-menu__nav" aria-label="Mobile">
            <ul>
              {navLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="mobile-menu__link"
                    activeProps={{ className: 'is-active', 'aria-current': 'page' }}
                    onClick={closeMenu}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mobile-menu__foot">
            <PillLink to="/contact" fullWidth onClick={closeMenu}>
              Start a project
            </PillLink>
            <a className="mobile-menu__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="mobile-menu__socials">
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer">
                Résumé
              </a>
            </div>
          </div>
        </div>
      </Drawer>
    </>
  );
}
