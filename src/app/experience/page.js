import { FileText } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { EXPERIENCE, EDUCATION, CERTIFICATIONS } from '@/data/experience';
import { SKILL_GROUPS } from '@/data/skills';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import ContactCTA from '@/components/home/ContactCTA';

export const metadata = {
  title: 'Experience',
  description: `Full career history, education, certifications, and technical stack of ${PORTFOLIO.name}.`,
};

export default function ExperiencePage() {
  return (
    <>
      <section className="page-header">
        <Container>
          <Reveal>
            <span className="mono-label">03 / Career</span>
            <h1 className="page-header__title">Experience, Education &amp; Credentials</h1>
            <p className="lead-copy" style={{ marginBottom: '2rem' }}>
              Seven years building resilient frontend platforms, real-time telemetry interfaces, and
              design systems across startups and independent engagements.
            </p>
            <Button demoLink variant="primary">
              <FileText size={15} aria-hidden="true" />
              <span>Download Full Resume (PDF)</span>
            </Button>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading index="01" eyebrow="Work History" title="Experience Timeline" />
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
                  <span className="mono-label">{entry.location}</span>
                </div>

                <p>{entry.description}</p>

                {entry.highlights && entry.highlights.length > 0 && (
                  <ul className="timeline__highlights">
                    {entry.highlights.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}

                <div className="timeline__tech">
                  {entry.tech.map((item) => (
                    <span key={item} className="tech-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading index="02" eyebrow="Academic" title="Education" />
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
            <SectionHeading index="03" eyebrow="Verified" title="Certifications" />
          </Reveal>

          <div className="credentials-grid">
            {CERTIFICATIONS.map((cert, idx) => (
              <Reveal key={cert.title} delay={idx * 80} className="credential-card">
                <span className="mono-label">{cert.year}</span>
                <h3>{cert.title}</h3>
                <p className="mono-value">{cert.issuer}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="section">
        <Container>
          <Reveal>
            <SectionHeading index="04" eyebrow="Capabilities" title="Skills &amp; Tools" />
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
