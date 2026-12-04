import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';

export default function AboutPreview() {
  return (
    <section className="section">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            index="02"
            eyebrow="Profile"
            title="Engineering with Editorial Discipline"
          />
        </Reveal>

        <div className="about-preview">
          <Reveal variant="clip" delay={60} duration={860}>
            <div className="portrait-frame">
              <img src={PORTFOLIO.profileImage} alt={PORTFOLIO.profileAlt} />
            </div>
          </Reveal>

          <Reveal variant="right" delay={140} duration={760} className="about-preview__content">
            <p className="lead-copy">{PORTFOLIO.extendedStory[0]}</p>
            <p>{PORTFOLIO.extendedStory[1]}</p>

            <div className="metrics-grid">
              {PORTFOLIO.metrics.map((metric, idx) => (
                <Reveal key={metric.label} variant="up" delay={180 + idx * 75} className="metric-cell">
                  <div className="metric-cell__value">{metric.value}</div>
                  <div className="mono-label">{metric.label}</div>
                </Reveal>
              ))}
            </div>

            <div style={{ marginTop: '0.5rem' }}>
              <Button href="/about" variant="secondary">
                <span>More About Me</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
