import Reveal from '@/components/common/Reveal';

export default function ProjectGallery({ items = [] }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <div className="project-gallery">
      {items.map((item, idx) => (
        <Reveal key={`${item.src}-${idx}`} delay={idx * 90} as="figure" className="project-gallery__figure">
          <img src={item.src} alt={item.caption || `Project detail ${idx + 1}`} loading="lazy" />
          {item.caption && (
            <figcaption className="project-gallery__caption mono-label">
              {item.caption}
            </figcaption>
          )}
        </Reveal>
      ))}
    </div>
  );
}
