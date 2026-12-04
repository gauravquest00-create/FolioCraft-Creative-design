import { SKILL_GROUPS } from '@/data/skills';
import Container from '@/components/common/Container';
import SectionHeading from '@/components/common/SectionHeading';
import Reveal from '@/components/common/Reveal';

export default function SkillsSection() {
  return (
    <section className="section">
      <Container>
        <Reveal variant="up">
          <SectionHeading
            index="03"
            eyebrow="Capabilities"
            title="Skills &amp; Technologies"
            subtitle="Organized by discipline—focused on durable web standards, predictable architectures, and maintainable code."
          />
        </Reveal>

        <div className="skills-list">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal
              key={group.id}
              variant="up"
              delay={idx * 85}
              duration={700}
              className="skills-row"
            >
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
  );
}
