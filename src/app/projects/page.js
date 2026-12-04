import { PORTFOLIO } from '@/data/portfolio';
import Container from '@/components/common/Container';
import Reveal from '@/components/common/Reveal';
import ProjectGrid from '@/components/projects/ProjectGrid';
import ContactCTA from '@/components/home/ContactCTA';

export const metadata = {
  title: 'Projects',
  description: `Selected web applications, design systems, and case studies built by ${PORTFOLIO.name}.`,
};

export default function ProjectsPage() {
  return (
    <>
      <section className="page-header">
        <Container>
          <Reveal>
            <span className="mono-label">02 / Archive</span>
            <h1 className="page-header__title">Selected Work &amp; Case Studies</h1>
            <p className="lead-copy">
              Filter by category or search by project title and technology stack to explore full
              engineering breakdowns.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <ProjectGrid />
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
