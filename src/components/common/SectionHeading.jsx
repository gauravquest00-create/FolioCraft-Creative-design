export default function SectionHeading({ index, eyebrow, title, subtitle, action }) {
  return (
    <div className="section-heading">
      <div>
        {(index || eyebrow) && (
          <div className="section-heading__eyebrow">
            {index && <span className="section-heading__index">{index}</span>}
            {eyebrow && <span className="mono-label">{eyebrow}</span>}
          </div>
        )}
        <h2>{title}</h2>
        {subtitle && <p className="section-heading__subtitle">{subtitle}</p>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
