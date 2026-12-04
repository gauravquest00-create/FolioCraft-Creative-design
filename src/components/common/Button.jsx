'use client';

import Link from 'next/link';
import { useDemoLink } from '@/hooks/useDemoLink';

export default function Button({
  children,
  href,
  variant = 'primary',
  demoLink = false,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  ...rest
}) {
  const { handleDemoClick } = useDemoLink();
  const classes = `btn btn--${variant} ${className}`.trim();

  // External / preview-disabled links stay inert and trigger the monospace toast.
  if (demoLink) {
    return (
      <a
        href="#"
        className={classes}
        onClick={(e) => {
          handleDemoClick(e);
          if (onClick) onClick(e);
        }}
        {...rest}
      >
        {children}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}
