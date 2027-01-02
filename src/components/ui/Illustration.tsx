import clsx from 'clsx';
import { illustrations, type IllustrationName } from '~/content/illustrations';

type IllustrationProps = {
  art: IllustrationName;
  className?: string;
  priority?: boolean;
  alt?: string;
};

/** Transparent SVG spot illustration with intrinsic dimensions and lazy loading. */
export function Illustration({ art, className, priority = false, alt }: IllustrationProps) {
  const meta = illustrations[art];

  return (
    <img
      className={clsx('illustration', className)}
      src={`/illustrations/${art}.svg`}
      width={meta.width}
      height={meta.height}
      alt={alt ?? meta.alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : undefined}
      decoding="async"
    />
  );
}
