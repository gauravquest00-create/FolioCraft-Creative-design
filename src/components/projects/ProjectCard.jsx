import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="project-card">
      <div className="project-card__media">
        <img
          src={project.image}
          alt={project.title}
          className="project-card__image"
          loading="lazy"
        />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span className="mono-label">{project.category}</span>
          <span className="mono-label">{project.year}</span>
        </div>

        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__desc">{project.shortDescription}</p>

        <div className="project-card__stack">
          {project.stack.slice(0, 4).map((tech) => (
            <span key={tech} className="tech-tag">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card__footer">
          <span>View Case Study</span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </div>
      </div>
    </Link>
  );
}
