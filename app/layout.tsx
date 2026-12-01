import '@fontsource-variable/parkinsans';
import '@fontsource-variable/host-grotesk';
import '@fontsource-variable/ubuntu-sans-mono';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { ThemeProvider } from 'jamstacks';
import { ThemeScript } from 'jamstacks/server';
import { SiteHeader } from '../components/site-header';
import { SiteFooter } from '../components/site-footer';
import { business } from '../content/business';
import { site } from '../lib/site';
import './tailwind.input.css';

const defaultDescription = site.description || business.introduction;
const socialImage = site.url ? `${site.url}/og.png` : undefined;

export const metadata: Metadata = {
  title: { default: site.name, template: `%s — ${site.name}` },
  description: defaultDescription,
  ...(site.url ? { metadataBase: new URL(`${site.url}/`) } : {}),
  openGraph: {
    type: 'website',
    siteName: site.name,
    title: site.name,
    description: defaultDescription,
    images: socialImage ? [{ url: socialImage, width: 1200, height: 630, alt: 'Contemporary residential apartment building' }] : undefined,
  },
  twitter: {
    card: socialImage ? 'summary_large_image' : 'summary',
    images: socialImage ? [socialImage] : undefined,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="color-scheme" content="light dark" />
        <ThemeScript />
      </head>
      <body>
        <ThemeProvider>
          <a className="skip-link" href="#main">Skip to content</a>
          <SiteHeader />
          <main id="main" tabIndex={-1}>{children}</main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
