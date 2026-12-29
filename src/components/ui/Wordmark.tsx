import { Link } from '@tanstack/react-router';
import clsx from 'clsx';

type WordmarkProps = {
  className?: string;
  onClick?: () => void;
  markSize?: number;
};

export function Wordmark({ className, onClick, markSize = 30 }: WordmarkProps) {
  return (
    <Link
      to="/"
      className={clsx('wordmark', className)}
      onClick={onClick}
      aria-label="Ridho Tamma — home"
    >
      <img
        src="/brand/r-mark.png"
        alt=""
        width={markSize}
        height={markSize}
        className="wordmark__mark"
        aria-hidden="true"
      />
      <span className="wordmark__text">Ridho Tamma</span>
    </Link>
  );
}
