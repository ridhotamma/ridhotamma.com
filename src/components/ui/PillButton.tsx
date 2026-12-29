import Button, { type ButtonProps } from '@mui/material/Button';
import clsx from 'clsx';

export type PillTone = 'primary' | 'outline';

type PillButtonProps = Omit<ButtonProps, 'variant' | 'color'> & {
  tone?: PillTone;
  /** Anchor attributes for `component="a"` buttons. */
  target?: string;
  rel?: string;
};

/**
 * The single text-CTA recipe for the portfolio.
 * - primary: black pill with a white label, one per view
 * - outline: transparent pill with an ink border, for secondary actions
 */
export function PillButton({ tone = 'primary', className, ...props }: PillButtonProps) {
  return (
    <Button
      {...props}
      variant={tone === 'outline' ? 'outlined' : 'contained'}
      color="primary"
      className={clsx('pill', `pill--${tone}`, className)}
    />
  );
}
