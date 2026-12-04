'use client';

import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useDemoLink } from '@/hooks/useDemoLink';
import Container from '@/components/common/Container';
import Button from '@/components/common/Button';
import AvailabilityBadge from '@/components/common/AvailabilityBadge';
import SocialLinks from '@/components/common/SocialLinks';
import Reveal from '@/components/common/Reveal';

export default function ContactCTA() {
  const { handleDemoClick } = useDemoLink();

  return (
    <section className="section">
      <Container>
        <div className="contact-cta">
          <Reveal variant="up" delay={0} duration={760}>
            <span className="mono-label">{PORTFOLIO.contactCTA.eyebrow}</span>
            <h2 className="contact-cta__headline">{PORTFOLIO.contactCTA.headline}</h2>
            <p style={{ marginBottom: '2rem' }}>{PORTFOLIO.contactCTA.description}</p>
            <Button href="/contact" variant="primary">
              <span>{PORTFOLIO.contactCTA.primaryLabel}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
          </Reveal>

          <Reveal variant="right" delay={140} duration={760} className="contact-cta__panel">
            <AvailabilityBadge />
            <div>
              <p className="mono-label" style={{ marginBottom: '0.35rem' }}>
                Direct Email
              </p>
              <a
                href="#"
                onClick={handleDemoClick}
                className="social-link"
                style={{ color: 'var(--color-ink)' }}
              >
                <span>{PORTFOLIO.email}</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
            <div>
              <p className="mono-label" style={{ marginBottom: '0.5rem' }}>
                Elsewhere
              </p>
              <SocialLinks />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
