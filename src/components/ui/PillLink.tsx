import Button, { type ButtonProps } from '@mui/material/Button';
import { Link } from '@tanstack/react-router';
import clsx from 'clsx';
import type { ComponentType } from 'react';
import type { PillTone } from '~/components/ui/PillButton';

type PillLinkProps = Omit<ButtonProps, 'variant' | 'color' | 'href' | 'component'> & {
  tone?: PillTone;
  to: string;
  search?: Record<string, unknown>;
};

const RouterLink = Link as unknown as ComponentType<Record<string, unknown>>;

/** A Material UI pill button that renders as a TanStack Router link (client-side navigation). */
export function PillLink({ tone = 'primary', to, className, ...props }: PillLinkProps) {
  return (
    <Button
      {...props}
      component={RouterLink}
      to={to}
      variant={tone === 'outline' ? 'outlined' : 'contained'}
      color="primary"
      className={clsx('pill', `pill--${tone}`, className)}
    />
  );
}
