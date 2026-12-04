import { SERVICES } from '@/data/services';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';

export default function ServicesSection() {
  return (
    <section className="section">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            index="05"
            eyebrow="Engagements"
            title="Services"
            subtitle="Structured collaborations for teams that need senior execution without agency overhead."
          />
        </Reveal>

        <div className="services-grid">
          {SERVICES.map((service, idx) => (
            <Reveal
              key={service.index}
              variant="scale"
              delay={(idx % 2) * 110}
              duration={720}
              className="service-card"
            >
              <div className="service-card__top">
                <span className="section-heading__index">{service.index}</span>
                <span className="mono-label">{service.timeline}</span>
              </div>

              <h3>{service.title}</h3>
              <p>{service.summary}</p>

              <div className="service-card__deliverables">
                {service.deliverables.map((item) => (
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
