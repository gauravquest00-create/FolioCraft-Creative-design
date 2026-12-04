import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import Container from '@/components/common/Container';
import AvailabilityBadge from '@/components/common/AvailabilityBadge';
import SocialLinks from '@/components/common/SocialLinks';
import Button from '@/components/common/Button';
import Reveal from '@/components/common/Reveal';
import ContactForm from '@/components/forms/ContactForm';

export const metadata = {
  title: 'Contact',
  description: `Start a project or send an inquiry to ${PORTFOLIO.name}.`,
};

export default function ContactPage() {
  return (
    <>
      <section className="page-header">
        <Container>
          <Reveal>
            <span className="mono-label">04 / Contact</span>
            <h1 className="page-header__title">Start a Conversation</h1>
            <p className="lead-copy">
              Share a quick overview of your project, timeline, or advisory needs. Every inquiry
              goes straight to my inbox and tracking sheet.
            </p>
          </Reveal>
        </Container>
      </section>

      <section className="section">
        <Container>
          <div className="contact-layout">
            <Reveal delay={40}>
              <ContactForm />
            </Reveal>

            <Reveal delay={120} className="contact-sidebar">
              <div className="contact-sidebar__item">
                <span className="mono-label">Availability</span>
                <AvailabilityBadge />
              </div>

              <div className="contact-sidebar__item">
                <span className="mono-label">Direct Email</span>
                <div>
                  <Button demoLink variant="ghost">
                    <span>{PORTFOLIO.email}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Button>
                </div>
              </div>

              <div className="contact-sidebar__item">
                <span className="mono-label">Location</span>
                <span className="mono-value">{PORTFOLIO.location}</span>
              </div>

              <div className="contact-sidebar__item">
                <span className="mono-label">Social Profiles</span>
                <SocialLinks showHandles />
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}