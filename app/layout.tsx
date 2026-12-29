import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';
import '../src/styles/tokens.css';
import '../src/styles/global.css';
import { SiteChrome } from '@/src/components/layout/SiteChrome.jsx';

export const metadata: Metadata = {
  metadataBase: new URL('https://profnixglobal.uk'),
  title: {
    default: 'Profnix Global | Multi-Asset Financial Services & Live Markets',
    template: '%s | Profnix Global'
  },
  description: 'Professional brokerage and consultation services spanning global financial markets, foreign exchange, commodities, and digital assets.',
  applicationName: 'Profnix Global',
  openGraph: {
    type: 'website',
    siteName: 'Profnix Global',
    title: 'Profnix Global | Multi-Asset Financial Services & Live Markets',
    description: 'Professional brokerage and consultation services across global financial markets.'
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
