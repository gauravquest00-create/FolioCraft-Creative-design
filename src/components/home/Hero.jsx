import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import AvailabilityBadge from '@/components/common/AvailabilityBadge';
import Reveal from '@/components/common/Reveal';

export default function Hero() {
  return (
    <section className="hero">
      <Container>
        <Reveal variant="up" delay={0} duration={600} immediate className="hero__top-bar">
          <span className="mono-label">{PORTFOLIO.introLabel}</span>
          <AvailabilityBadge />
        </Reveal>

        <Reveal variant="up" delay={80} duration={760} immediate>
          <h1 className="hero__name">{PORTFOLIO.name}</h1>
        </Reveal>

        <div className="hero__grid">
          <Reveal variant="up" delay={150} duration={760} immediate>
            <h2 className="hero__headline">{PORTFOLIO.headline}</h2>
            <p className="hero__bio">{PORTFOLIO.shortBio}</p>
            <div className="hero__actions">
              <Button href="/projects" variant="primary">
                <span>Explore My Work</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
              <Button href="/contact" variant="secondary">
                <span>Let&apos;s Talk</span>
              </Button>
            </div>
          </Reveal>

          <Reveal variant="right" delay={220} duration={760} immediate className="hero__meta-panel">
            <div className="hero__meta-row">
              <span className="mono-label">Role</span>
              <span className="mono-value">{PORTFOLIO.role}</span>
            </div>
            <div className="hero__meta-row">
              <span className="mono-label">Based In</span>
              <span className="mono-value">{PORTFOLIO.location}</span>
            </div>
            <div className="hero__meta-row">
              <span className="mono-label">Availability</span>
              <span className="mono-value">{PORTFOLIO.availability.statusText}</span>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}