import { Link } from '@tanstack/react-router';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { RevealOnView } from '~/components/motion/Reveal';
import { getCategoryLabel, type Project } from '~/content/projects';
import { ProjectScreenshot } from '~/components/ui/ProjectScreenshot';
import '~/components/ui/ProjectCard.css';

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  sizes?: string;
};

const defaultSizes = '(max-width: 780px) calc(100vw - 48px), (max-width: 1200px) 46vw, 544px';

export function ProjectCard({ project, priority = false, sizes = defaultSizes }: ProjectCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <RevealOnView
      as="article"
      className="project-card"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <ProjectScreenshot
        project={project}
        sizes={sizes}
        priority={priority}
        className="project-card__media"
        logoClassName="project-logo--card"
        hovered={hovered}
      />

      <div className="project-card__body">
        <div className="project-card__text">
          <h3 className="item-title project-card__title">
            <Link
              to="/projects/$slug"
              params={{ slug: project.slug }}
              className="project-card__link"
            >
              {project.name}
            </Link>
          </h3>
          <p className="small project-card__meta">
            {getCategoryLabel(project.category)}, {project.client}
          </p>
        </div>
        <ArrowUpRight
          className="project-card__arrow"
          size={18}
          strokeWidth={1.75}
          aria-hidden="true"
        />
      </div>
    </RevealOnView>
  );
}
