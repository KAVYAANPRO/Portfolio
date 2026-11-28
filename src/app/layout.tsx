import type { Metadata, Viewport } from 'next';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/600.css';
import './signature.css';
import { getSiteUrl } from '@/lib/site-url';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: 'Kavyaan Peswani — Independent Developer & Creative Technologist',
    template: '%s — Kavyaan Peswani',
  },
  description:
    'Kavyaan Peswani builds AI-powered applications, software products, and developer experiences. Explore selected work, hackathon field notes, and capabilities.',
  openGraph: {
    type: 'website',
    title: 'Kavyaan Peswani',
    description: 'Ideas into reality.',
    siteName: 'Kavyaan Peswani',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#F5F0E7',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
