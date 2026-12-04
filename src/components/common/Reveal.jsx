'use client';

import { useScrollReveal } from '@/hooks/useScrollReveal';

export default function Reveal({
  children,
  variant = 'up',
  delay = 0,
  duration = 720,
  threshold = 0.08,
  immediate = false,
  className = '',
  as: Tag = 'div',
}) {
  const { ref, isVisible } = useScrollReveal({ threshold, immediate });

  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${variant} ${isVisible ? 'reveal--visible' : ''} ${className}`.trim()}
      style={{
        '--reveal-delay': `${delay}ms`,
        '--reveal-duration': `${duration}ms`,
      }}
    >
      {children}
    </Tag>
  );
}