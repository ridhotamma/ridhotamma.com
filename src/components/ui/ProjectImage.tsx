import type { Project } from '~/content/projects';

type ProjectImageProps = {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
};

const widths = [480, 960, 1440] as const;

function srcSet(base: string, extension: 'avif' | 'webp' | 'jpg'): string {
  return widths.map((width) => `${base}-${width}.${extension} ${width}w`).join(', ');
}

/**
 * Responsive, art-directed screenshot with AVIF + WebP + JPEG fallbacks.
 * Width/height come from the source screenshot to eliminate layout shift.
 */
export function ProjectImage({ project, sizes, priority = false, className }: ProjectImageProps) {
  const { image, name } = project;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(image.base, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(image.base, 'webp')} sizes={sizes} />
      <img
        src={`${image.base}-960.jpg`}
        srcSet={srcSet(image.base, 'jpg')}
        sizes={sizes}
        width={image.width}
        height={image.height}
        alt={image.alt || `${name} screenshot`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
      />
    </picture>
  );
}
