'use client';

import { ThemeProvider } from '@/hooks/useTheme';
import { DemoLinkProvider } from '@/hooks/useDemoLink';
import ScrollProgress from '@/components/common/ScrollProgress';
import DemoToast from '@/components/common/DemoToast';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function SiteShell({ children }) {
  return (
    <ThemeProvider>
      <DemoLinkProvider>
        <div className="site-shell">
          <ScrollProgress />
          <Navbar />
          <main className="site-main">{children}</main>
          <Footer />
          <DemoToast />
        </div>
      </DemoLinkProvider>
    </ThemeProvider>
  );
}
