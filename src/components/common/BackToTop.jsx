'use client';

import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const scrollToTop = () => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  return (
    <button type="button" className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
      <span>Back to top</span>
      <ArrowUp size={14} aria-hidden="true" />
    </button>
  );
}
