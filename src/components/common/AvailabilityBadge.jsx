import { PORTFOLIO } from '@/data/portfolio';

export default function AvailabilityBadge({ compact = false, bordered = false, className = '' }) {
  const { available, statusText, shortStatus } = PORTFOLIO.availability;

  return (
    <span
      className={`availability-badge ${bordered ? 'availability-badge--bordered' : ''} ${className}`.trim()}
    >
      <span
        className={`availability-badge__dot ${available ? '' : 'availability-badge__dot--busy'}`}
        aria-hidden="true"
      />
      <span>{compact ? shortStatus : statusText}</span>
    </span>
  );
}
