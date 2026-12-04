'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FOOTER_LINKS } from '@/data/navigation';
import { PORTFOLIO } from '@/data/portfolio';
import { useDemoLink } from '@/hooks/useDemoLink';
import Container from '@/components/common/Container';
import SocialLinks from '@/components/common/SocialLinks';
import BackToTop from '@/components/common/BackToTop';
import Reveal from '@/components/common/Reveal';

export default function Footer() {
  const { handleDemoClick } = useDemoLink();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <Container>
        <div className="footer__grid">
          <Reveal delay={0}>
            <Link href="/" className="navbar__brand">
			<img
  src="/images/logo.png"
  alt={PORTFOLIO.brandName}
  width={32}
  height={32}
  style={{ border: '1px solid var(--color-border)' }}
/>
              <span className="navbar__monogram">{PORTFOLIO.monogram}</span>
              <span className="navbar__edition">{PORTFOLIO.brandName}</span>
            </Link>
            <p style={{ marginTop: '1rem', fontSize: 'var(--text-sm)' }}>
              {PORTFOLIO.shortBio}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <p className="mono-label footer__col-title">Navigation</p>
            <nav className="footer__nav" aria-label="Footer navigation">
              {FOOTER_LINKS.map((item) => (
                <Link key={item.href} href={item.href}>
                  {item.label}
                </Link>
              ))}
            </nav>
          </Reveal>

          <Reveal delay={140}>
            <p className="mono-label footer__col-title">Direct &amp; Socials</p>
            <a
              href="#"
              onClick={handleDemoClick}
              className="social-link"
              style={{ marginBottom: '1.1rem', color: 'var(--color-ink)' }}
            >
              <span>{PORTFOLIO.email}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <SocialLinks />
          </Reveal>
        </div>

        <div className="footer__bottom">
          <p className="mono-label">
            &copy; {currentYear} {PORTFOLIO.name}. {PORTFOLIO.brandName} by {PORTFOLIO.seo.creator}.
          </p>
          <BackToTop />
        </div>
      </Container>
    </footer>
  );
}
