import { ArrowUpRight, FileText } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { EXPERIENCE, EDUCATION } from '@/data/experience';
import { SKILL_GROUPS } from '@/data/skills';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import ContactCTA from '@/components/home/ContactCTA';

export const metadata = {
  title: 'About',
  description: `Background, engineering philosophy, education, and capabilities of ${PORTFOLIO.name}.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="page-header">
        <Container>
          <Reveal>
            <span className="mono-label">01 / About</span>
            <h1 className="page-header__title">
              Crafting software with typographic clarity and durable architecture.
            </h1>
            <p className="lead-copy">{PORTFOLIO.shortBio}</p>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="about-preview">
            <Reveal delay={40}>
              <div className="portrait-frame">
                <img src={PORTFOLIO.profileImage} alt={PORTFOLIO.profileAlt} />
              </div>
              <div style={{ marginTop: '1.25rem', display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                <Button demoLink variant="primary">
                  <FileText size={15} aria-hidden="true" />
                  <span>Download Resume (PDF)</span>
                </Button>
                <Button href="/contact" variant="secondary">
                  <span>Get in Touch</span>
                </Button>
              </div>
            </Reveal>

            <Reveal delay={120} className="about-preview__content">
              <span className="mono-label">Full Story</span>
              {PORTFOLIO.extendedStory.map((paragraph, idx) => (
                <p key={idx} className={idx === 0 ? 'lead-copy' : ''}>
                  {paragraph}
                </p>
              ))}

              <div className="metrics-grid">
                {PORTFOLIO.metrics.map((metric) => (
                  <div key={metric.label} className="metric-cell">
                    <div className="metric-cell__value">{metric.value}</div>
                    <div className="mono-label">{metric.label}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading
              index="02"
              eyebrow="Trajectory"
              title="Career Journey"
              action={
                <Button href="/experience" variant="ghost">
                  <span>View Full Experience</span>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Button>
              }
            />
          </Reveal>

          <div className="timeline">
            {EXPERIENCE.map((entry, idx) => (
              <Reveal key={entry.id} delay={idx * 80} className="timeline__entry">
                <span className="timeline__marker" aria-hidden="true" />
                <div className="timeline__header">
                  <h3 className="timeline__role">{entry.role}</h3>
                  <span className="mono-label">{entry.period}</span>
                </div>
                <div className="timeline__company">
                  <span className="mono-value">{entry.company}</span>
                  <span className="tech-tag">{entry.type}</span>
                </div>
                <p>{entry.description}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading index="03" eyebrow="Academic" title="Education" />
          </Reveal>

          <div className="credentials-grid">
            {EDUCATION.map((item, idx) => (
              <Reveal key={item.institution} delay={idx * 90} className="credential-card">
                <span className="mono-label">{item.period}</span>
                <h3>{item.degree}</h3>
                <p className="mono-value">{item.institution}</p>
                <p>{item.details}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading index="04" eyebrow="Toolkit" title="Skills &amp; Tools" />
          </Reveal>

          <div className="skills-list">
            {SKILL_GROUPS.map((group, idx) => (
              <Reveal key={group.id} delay={idx * 70} className="skills-row">
                <div className="skills-row__head">
                  <span className="section-heading__index">{group.index}</span>
                  <h3 className="skills-row__title">{group.category}</h3>
                </div>
                <div className="skills-row__items">
                  {group.items.map((item) => (
                    <span key={item} className="skill-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
