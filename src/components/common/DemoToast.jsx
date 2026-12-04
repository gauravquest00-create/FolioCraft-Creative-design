'use client';

import { useDemoLink } from '@/hooks/useDemoLink';

export default function DemoToast() {
  const { toastVisible, toastMessage } = useDemoLink();

  return (
    <div
      className={`demo-toast ${toastVisible ? 'demo-toast--visible' : ''}`}
      role="status"
      aria-live="polite"
      aria-atomic="true"
    >
      <span className="demo-toast__dot" aria-hidden="true" />
      <span>{toastMessage}</span>
    </div>
  );
}
