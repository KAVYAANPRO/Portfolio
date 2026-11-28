import type { Metadata, Viewport } from 'next';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import './globals.css';
import './warm.css';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: { default: 'Kavyaan Peswani — Developer. Builder. Entrepreneur.', template: '%s — Kavyaan Peswani' },
  description: 'Kavyaan Peswani builds AI powered applications, software products and developer experiences. Explore selected work, experiments and ideas.',
  openGraph: { type: 'website', title: 'Kavyaan Peswani', description: "Building what doesn't exist yet.", siteName: 'Kavyaan Peswani' },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#080a0d' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
