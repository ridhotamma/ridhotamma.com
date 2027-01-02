import IconButton from '@mui/material/IconButton';
import { Link } from '@tanstack/react-router';
import { AnimatePresence, motion, type Variants } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { PillLink } from '~/components/ui/PillLink';
import { Wordmark } from '~/components/ui/Wordmark';
import '~/components/layout/SiteHeader.css';

const navLinks = [
  { to: '/projects', label: 'Work' },
  { to: '/services', label: 'Services' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
] as const;

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const EASE_IN: [number, number, number, number] = [0.4, 0, 0.2, 1];

const linkVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: EASE_OUT, delay: 0.14 + index * 0.07 },
  }),
  exit: (index: number) => ({
    opacity: 0,
    y: 26,
    transition: {
      duration: 0.18,
      ease: EASE_IN,
      delay: (navLinks.length - 1 - index) * 0.04,
    },
  }),
};

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeMenu = () => setOpen(false);

  useEffect(() => {
    if (!open) return;

    const menuButton = menuButtonRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Keep the page behind the modal menu out of the tab order and accessibility tree.
    const background = Array.from(
      document.querySelectorAll<HTMLElement>('.skip-link, .site-header, #main, .site-footer'),
    );
    const previousInert = background.map((element) => element.inert);
    for (const element of background) element.inert = true;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;
      const panel = panelRef.current;
      if (!panel) return;
      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      );
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktop = window.matchMedia('(min-width: 901px)');
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onViewportChange);
    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 80);

    return () => {
      document.body.style.overflow = previousOverflow;
      background.forEach((element, index) => {
        element.inert = previousInert[index] ?? false;
      });
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onViewportChange);
      window.clearTimeout(focusTimer);
      menuButton?.focus();
    };
  }, [open]);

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
            <PillLink to="/contact" className="site-header__talk">
              Let&rsquo;s talk
            </PillLink>

            <IconButton
              ref={menuButtonRef}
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

      <AnimatePresence>
        {open ? (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.2, ease: EASE_OUT } }}
            exit={{
              opacity: 0,
              transition: { duration: 0.2, ease: EASE_IN, delay: 0.34 },
            }}
          >
            <div className="mobile-menu__scrim" aria-hidden="true" onMouseDown={closeMenu} />
            <motion.div
              ref={panelRef}
              id="mobile-menu"
              className="mobile-menu__panel"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: '-100%' }}
              animate={{ x: 0, transition: { duration: 0.46, ease: EASE_OUT } }}
              exit={{
                x: '-100%',
                transition: { duration: 0.34, ease: EASE_IN, delay: 0.16 },
              }}
            >
              <div className="mobile-menu__top">
                <Wordmark onClick={closeMenu} />
                <IconButton
                  ref={closeButtonRef}
                  className="icon-button"
                  onClick={closeMenu}
                  aria-label="Close menu"
                >
                  <X size={22} strokeWidth={1.75} aria-hidden="true" />
                </IconButton>
              </div>

              <nav className="mobile-menu__nav" aria-label="Mobile">
                <ul>
                  {navLinks.map((link, index) => (
                    <motion.li
                      key={link.to}
                      custom={index}
                      variants={linkVariants}
                      initial="hidden"
                      animate="visible"
                      exit="exit"
                    >
                      <Link
                        to={link.to}
                        className="mobile-menu__link"
                        activeProps={{ className: 'is-active', 'aria-current': 'page' }}
                        onClick={closeMenu}
                      >
                        {link.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <div className="mobile-menu__foot">
                <PillLink to="/contact" fullWidth onClick={closeMenu}>
                  Start a project
                </PillLink>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
