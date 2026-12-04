import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Code2, ExternalLink } from 'lucide-react';
import { PROJECTS, getProjectBySlug, getAdjacentProjects } from '@/data/projects';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import ProjectGallery from '@/components/projects/ProjectGallery';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await Promise.resolve(params);
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: project.title,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await Promise.resolve(params);
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(project.slug);

  return (
    <>
      <section className="page-header">
        <Container>
          <Reveal>
            <div style={{ marginBottom: '1.75rem' }}>
              <Button href="/projects" variant="ghost">
                <ArrowLeft size={14} aria-hidden="true" />
                <span>Back to Projects</span>
              </Button>
            </div>

            <span className="mono-label">
              {project.category} / {project.year}
            </span>
            <h1 className="page-header__title">{project.title}</h1>
            <p className="lead-copy">{project.shortDescription}</p>

            <div className="case-hero-meta">
              <div className="case-hero-meta__cell">
                <span className="mono-label">Client</span>
                <span className="mono-value">{project.client}</span>
              </div>
              <div className="case-hero-meta__cell">
                <span className="mono-label">Role</span>
                <span className="mono-value">{project.role}</span>
              </div>
              <div className="case-hero-meta__cell">
                <span className="mono-label">Category</span>
                <span className="mono-value">{project.category}</span>
              </div>
              <div className="case-hero-meta__cell">
                <span className="mono-label">Year</span>
                <span className="mono-value">{project.year}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem', marginBottom: '2.25rem' }}>
              <Button demoLink variant="primary">
                <ExternalLink size={15} aria-hidden="true" />
                <span>Live Site</span>
              </Button>
              <Button demoLink variant="secondary">
                <Code2 size={15} aria-hidden="true" />
                <span>Source Code</span>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={90} className="case-hero-image">
            <img src={project.image} alt={project.title} />
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <span className="mono-label">01 / Overview</span>
            <h2 style={{ marginBlock: '0.75rem 1.25rem' }}>Project Context</h2>
            <p className="lead-copy">{project.overview}</p>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="case-split">
            <Reveal delay={0}>
              <span className="mono-label">02 / Challenge</span>
              <h3 style={{ marginBlock: '0.75rem 1rem' }}>The Problem</h3>
              <p>{project.problem}</p>
            </Reveal>

            <Reveal delay={90}>
              <span className="mono-label">03 / Architecture</span>
              <h3 style={{ marginBlock: '0.75rem 1rem' }}>The Solution</h3>
              <p>{project.solution}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="case-split">
            <Reveal delay={0}>
              <span className="mono-label">04 / Goals</span>
              <h3 style={{ marginTop: '0.75rem' }}>Core Objectives</h3>
              <ul className="case-list">
                {project.objectives.map((item, idx) => (
                  <li key={idx}>
                    <span className="case-list__bullet">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={90}>
              <span className="mono-label">05 / Highlights</span>
              <h3 style={{ marginTop: '0.75rem' }}>Key Features</h3>
              <ul className="case-list">
                {project.features.map((item, idx) => (
                  <li key={idx}>
                    <span className="case-list__bullet">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section-tight">
        <Container>
          <Reveal>
            <span className="mono-label">06 / Stack</span>
            <h3 style={{ marginBlock: '0.75rem 1.25rem' }}>Technologies Used</h3>
            <div className="skills-row__items">
              {project.stack.map((tech) => (
                <span key={tech} className="skill-chip">
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      {project.gallery && project.gallery.length > 0 && (
        <section className="section">
          <Container>
            <Reveal>
              <span className="mono-label">07 / Visuals</span>
              <h3 style={{ marginBlock: '0.75rem 1.75rem' }}>Interface Gallery</h3>
            </Reveal>
            <ProjectGallery items={project.gallery} />
          </Container>
        </section>
      )}

      <section className="section-tight">
        <Container>
          <nav className="case-nav" aria-label="Adjacent case studies">
            {prev ? (
              <Link href={`/projects/${prev.slug}`} className="case-nav__link">
                <span className="mono-label">&larr; Previous Project</span>
                <span className="font-display" style={{ fontSize: 'var(--text-lg)' }}>
                  {prev.title}
                </span>
              </Link>
            ) : (
              <div className="case-nav__link">
                <span className="mono-label">Start of Archive</span>
                <span className="mono-value" style={{ color: 'var(--color-muted)' }}>
                  No earlier project
                </span>
              </div>
            )}

            {next ? (
              <Link href={`/projects/${next.slug}`} className="case-nav__link case-nav__link--next">
                <span className="mono-label">Next Project &rarr;</span>
                <span className="font-display" style={{ fontSize: 'var(--text-lg)' }}>
                  {next.title}
                </span>
              </Link>
            ) : (
              <Link href="/projects" className="case-nav__link case-nav__link--next">
                <span className="mono-label">End of Archive</span>
                <span
                  className="font-display"
                  style={{
                    fontSize: 'var(--text-lg)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'flex-end',
                    gap: '0.4rem',
                  }}
                >
                  <span>Browse All Projects</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </Link>
            )}
          </nav>
        </Container>
      </section>
    </>
  );
}
