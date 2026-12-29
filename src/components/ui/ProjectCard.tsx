import { Link } from '@tanstack/react-router';
import { getCategoryLabel, type Project } from '~/content/projects';
import { ProjectImage } from '~/components/ui/ProjectImage';
import '~/components/ui/ProjectCard.css';

type ProjectCardProps = {
  project: Project;
  priority?: boolean;
  sizes?: string;
};

const defaultSizes = '(max-width: 767px) calc(100vw - 48px), (max-width: 1200px) 46vw, 520px';

export function ProjectCard({ project, priority = false, sizes = defaultSizes }: ProjectCardProps) {
  return (
    <article className="project-card">
      <div className="project-card__media">
        <ProjectImage project={project} sizes={sizes} priority={priority} />
      </div>

      <div className="project-card__body">
        <h3 className="item-title project-card__title">
          <Link to="/projects/$slug" params={{ slug: project.slug }} className="project-card__link">
            {project.name}
          </Link>
        </h3>
        <p className="project-card__summary">{project.summary}</p>
        <p className="small project-card__category">{getCategoryLabel(project.category)}</p>
      </div>
    </article>
  );
}
