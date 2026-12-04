import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import ProjectCard from '@/components/projects/ProjectCard';

export default function FeaturedProjects() {
  const featured = PROJECTS.filter((project) => project.featured).slice(0, 4);

  return (
    <section className="section">
      <Container>
        <Reveal variant="up" delay={0}>
          <SectionHeading
            index="01"
            eyebrow="Selected Work"
            title="Recent Case Studies"
            subtitle="Production systems, storefronts, and design architecture shipped for founders and product teams."
            action={
              <Button href="/projects" variant="ghost">
                <span>View All Projects</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <div className="featured-grid">
          {featured.map((project, idx) => {
            const isWide = idx === 0 || idx === 3;
            const isOffset = idx === 1 || idx === 3;
            const itemClass = [
              isWide ? 'featured-grid__item--wide' : 'featured-grid__item--narrow',
              isOffset ? 'featured-grid__item--offset' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <Reveal
                key={project.slug}
                variant={idx % 2 === 0 ? 'up' : 'scale'}
                delay={(idx % 2) * 120}
                duration={780}
                className={itemClass}
              >
                <ProjectCard project={project} />
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
