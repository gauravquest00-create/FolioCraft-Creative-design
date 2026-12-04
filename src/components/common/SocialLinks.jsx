'use client';

import { ArrowUpRight } from 'lucide-react';
import { PORTFOLIO } from '@/data/portfolio';
import { useDemoLink } from '@/hooks/useDemoLink';

export default function SocialLinks({ showHandles = false, className = '' }) {
  const { handleDemoClick } = useDemoLink();

  return (
    <div className={`social-links ${className}`.trim()}>
      {PORTFOLIO.socialLinks.map((item) => {
        const isLiveUrl = Boolean(item.href && item.href.trim() !== '' && item.href.trim() !== '#');

        return (
          <a
            key={item.label}
            href={isLiveUrl ? item.href : '#'}
            target={isLiveUrl ? '_blank' : undefined}
            rel={isLiveUrl ? 'noopener noreferrer' : undefined}
            className="social-link"
            onClick={isLiveUrl ? undefined : handleDemoClick}
            aria-label={isLiveUrl ? item.label : `${item.label} (preview link)`}
          >
            <span>{showHandles ? `${item.label} (${item.handle})` : item.label}</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}