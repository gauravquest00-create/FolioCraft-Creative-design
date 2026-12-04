'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '@/data/navigation';
import { PORTFOLIO } from '@/data/portfolio';
import Container from '@/components/common/Container';
import AvailabilityBadge from '@/components/common/AvailabilityBadge';
import ThemeToggle from '@/components/common/ThemeToggle';
import MobileMenu from '@/components/layout/MobileMenu';

export default function Navbar() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="navbar">
        <Container className="navbar__inner">
		
          <Link href="/" className="navbar__brand" aria-label={`${PORTFOLIO.name} Home`}>
		  
            <span className="navbar__monogram">{PORTFOLIO.monogram}</span>
            <span className="navbar__edition">{PORTFOLIO.brandName}</span>
          </Link>

          <nav className="navbar__links" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === '/'
                  ? pathname === '/'
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`navbar__link ${isActive ? 'navbar__link--active' : ''}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="navbar__actions">
            <AvailabilityBadge compact bordered className="navbar__availability" />
            <ThemeToggle />
            <button
              type="button"
              className="navbar__menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
            >
              <Menu size={18} aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}
