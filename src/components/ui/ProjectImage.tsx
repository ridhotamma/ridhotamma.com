import type { Project, ProjectImage as ProjectImageData } from '~/content/projects';

type ProjectImageProps = {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Optional override so extra gallery screenshots can reuse the same pipeline. */
  image?: ProjectImageData;
};

const widths = [240, 480, 720, 960, 1440] as const;

function srcSet(base: string, extension: 'avif' | 'webp' | 'jpg'): string {
  return widths.map((width) => `${base}-${width}.${extension} ${width}w`).join(', ');
}

/**
 * Responsive, art-directed screenshot with AVIF + WebP + JPEG fallbacks.
 * Width/height come from the source screenshot to eliminate layout shift.
 */
export function ProjectImage({
  project,
  image,
  sizes,
  priority = false,
  className,
}: ProjectImageProps) {
  const media = image ?? project.image;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet(media.base, 'avif')} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet(media.base, 'webp')} sizes={sizes} />
      <img
        src={`${media.base}-960.jpg`}
        srcSet={srcSet(media.base, 'jpg')}
        sizes={sizes}
        width={media.width}
        height={media.height}
        alt={media.alt || `${project.name} screenshot`}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}
