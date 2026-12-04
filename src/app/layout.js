import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from 'next/font/google';
import { PORTFOLIO } from '@/data/portfolio';
import { THEME_CONFIG } from '@/data/theme';
import SiteShell from '@/components/layout/SiteShell';

import '@/styles/variables.css';
import '@/styles/reset.css';
import '@/styles/typography.css';
import '@/styles/global.css';
import '@/styles/animations.css';
import '@/styles/responsive.css';

const syne = Syne({
  subsets: ['latin'],
  weight: ['600', '700', '800'],
  variable: '--font-syne',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata = {
  title: {
    default: PORTFOLIO.seo.defaultTitle,
    template: PORTFOLIO.seo.titleTemplate,
  },
  description: PORTFOLIO.seo.description,
  creator: PORTFOLIO.seo.creator,
  icons: {
    icon: [{ url: '/logo.png', type: 'image/png' }],
    shortcut: ['/logo.png'],
    apple: [{ url: '/logo.png', sizes: '512x512', type: 'image/png' }],
  },
  openGraph: {
    title: PORTFOLIO.seo.defaultTitle,
    description: PORTFOLIO.seo.description,
    siteName: PORTFOLIO.seo.siteName,
    type: 'website',
    images: [
      {
        url: '/logo.png',
        width: 512,
        height: 512,
        alt: PORTFOLIO.seo.siteName,
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: PORTFOLIO.seo.defaultTitle,
    description: PORTFOLIO.seo.description,
    images: ['/logo.png'],
  },
};

// Runs before paint to apply saved light/dark theme without a flash of wrong colors.
const themeInitScript = `
(function() {
  try {
    var key = ${JSON.stringify(THEME_CONFIG.storageKey)};
    var saved = window.localStorage.getItem(key);
    var theme = saved === 'dark' || saved === 'light' ? saved : ${JSON.stringify(THEME_CONFIG.defaultTheme)};
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', ${JSON.stringify(THEME_CONFIG.defaultTheme)});
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      data-theme={THEME_CONFIG.defaultTheme}
      suppressHydrationWarning
      className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <head>
        <link rel="icon" type="image/png" href="/logo.png" />
        <link rel="shortcut icon" type="image/png" href="/logo.png" />
        <link rel="apple-touch-icon" href="/logo.png" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}