import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCE } from '@/data/experience';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';

export default function ExperiencePreview() {
  const recentRoles = EXPERIENCE.slice(0, 3);

  return (
    <section className="section">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            index="04"
            eyebrow="Career"
            title="Experience Timeline"
            action={
              <Button href="/experience" variant="ghost">
                <span>Full Experience</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            }
          />
        </Reveal>

        <div className="timeline">
          {recentRoles.map((entry, idx) => (
            <Reveal
              key={entry.id}
              variant="left"
              delay={idx * 110}
              duration={740}
              className="timeline__entry"
            >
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
  );
}
