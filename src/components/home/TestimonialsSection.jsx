import { TESTIMONIALS } from '@/data/testimonials';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';

export default function TestimonialsSection() {
  // Auto-hide completely when testimonials.js is empty.
  if (!Array.isArray(TESTIMONIALS) || TESTIMONIALS.length === 0) {
    return null;
  }

  return (
    <section className="section">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            index="06"
            eyebrow="Endorsements"
            title="What Collaborators Say"
          />
        </Reveal>

        <div className="testimonials-grid">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal
              key={item.id}
              variant="up"
              delay={idx * 110}
              duration={740}
              className="testimonial-card"
            >
              <blockquote className="testimonial-card__quote">
                &ldquo;{item.quote}&rdquo;
              </blockquote>

              <div className="testimonial-card__author">
                <div className="mono-value">{item.author}</div>
                <div className="mono-label">
                  {item.role}, {item.company}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
