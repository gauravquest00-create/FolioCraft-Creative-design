'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { ArrowUpRight, X } from 'lucide-react';
import { NAV_LINKS } from '@/data/navigation';
import { PORTFOLIO } from '@/data/portfolio';
import AvailabilityBadge from '@/components/common/AvailabilityBadge';
import SocialLinks from '@/components/common/SocialLinks';

export default function MobileMenu({ isOpen, onClose, pathname }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        className={`mobile-drawer-backdrop ${isOpen ? 'mobile-drawer-backdrop--open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside
        className={`mobile-drawer ${isOpen ? 'mobile-drawer--open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
      >
        <div>
          <div className="mobile-drawer__header">
            <span className="navbar__monogram">{PORTFOLIO.monogram}</span>
            <button
              type="button"
              className="navbar__menu-btn"
              style={{ display: 'inline-flex' }}
              onClick={onClose}
              aria-label="Close menu"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-drawer__nav" aria-label="Mobile primary">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`mobile-drawer__link ${isActive ? 'mobile-drawer__link--active' : ''}`}
                  onClick={onClose}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} aria-hidden="true" />
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mobile-drawer__footer">
          <AvailabilityBadge />
          <SocialLinks />
        </div>
      </aside>
    </>
  );
}
