import IconButton from '@mui/material/IconButton';
import Tooltip from '@mui/material/Tooltip';
import { motion } from 'framer-motion';
import { FileText, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '~/components/ui/BrandIcons';
import { profile } from '~/content/profile';

const links = [
  { label: 'GitHub', href: profile.githubUrl, Icon: GitHubIcon, external: true },
  { label: 'LinkedIn', href: profile.linkedinUrl, Icon: LinkedInIcon, external: true },
  { label: 'Email', href: `mailto:${profile.email}`, Icon: Mail, external: false },
  { label: 'Résumé', href: profile.resumeUrl, Icon: FileText, external: true },
] as const;

export function SocialLinks() {
  return (
    <ul className="social-links">
      {links.map(({ label, href, Icon, external }) => (
        <li key={label}>
          <motion.span
            className="social-links__item"
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            <Tooltip title={label} arrow enterDelay={800} enterNextDelay={800}>
              <IconButton
                component="a"
                href={href}
                className="icon-button"
                aria-label={
                  label === 'Email'
                    ? `Email ${profile.name}`
                    : label === 'Résumé'
                      ? `View ${profile.name}'s résumé`
                      : `Visit ${profile.name}'s ${label} profile`
                }
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <Icon size={18} aria-hidden="true" />
              </IconButton>
            </Tooltip>
          </motion.span>
        </li>
      ))}
    </ul>
  );
}
