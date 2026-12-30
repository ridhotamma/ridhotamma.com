import { motion } from 'framer-motion';
import type { Project, ProjectImage as ProjectImageData } from '~/content/projects';
import { ProjectImage } from '~/components/ui/ProjectImage';
import { ProjectLogo } from '~/components/ui/ProjectLogo';
import '~/components/ui/ProjectScreenshot.css';

type ProjectScreenshotProps = {
  project: Project;
  image?: ProjectImageData;
  sizes: string;
  priority?: boolean;
  className?: string;
  logoClassName?: string;
  /**
   * Optional controlled hover state, used when a parent wrapper (like a card
   * link overlay) owns the pointer target. When omitted the frame tracks its
   * own hover.
   */
  hovered?: boolean;
};

const overlayVariants = {
  rest: { opacity: 1 },
  hover: { opacity: 0 },
};

/**
 * Project screenshot frame with a soft dark overlay and a square logo avatar.
 * The overlay fades away smoothly while hovered.
 */
export function ProjectScreenshot({
  project,
  image,
  sizes,
  priority = false,
  className,
  logoClassName,
  hovered,
}: ProjectScreenshotProps) {
  const controlled = hovered !== undefined;

  return (
    <motion.div
      className={className}
      initial="rest"
      animate={controlled ? (hovered ? 'hover' : 'rest') : 'rest'}
      whileHover={controlled ? undefined : 'hover'}
    >
      <ProjectImage project={project} image={image} sizes={sizes} priority={priority} />
      <motion.span
        className="project-screenshot__overlay"
        aria-hidden="true"
        variants={overlayVariants}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      />
      <ProjectLogo slug={project.slug} name={project.name} className={logoClassName} />
    </motion.div>
  );
}
