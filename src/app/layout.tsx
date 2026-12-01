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

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: '/',
  },
  title: {
    default: 'Kavyaan Peswani — Independent Developer & Creative Technologist',
    template: '%s — Kavyaan Peswani',
  },
  description:
    'Official portfolio of Kavyaan Peswani — independent developer, creative technologist, and builder in Ahmedabad, India. Explore REAM AI, Convoy, Staffroom AI, AmdavadHacks, and hackathon field notes.',
  keywords: [
    'Kavyaan Peswani',
    'Kavyaan',
    'Independent Developer',
    'Creative Technologist',
    'AmdavadHacks',
    'REAM AI',
    'Staffroom AI',
    'Convoy',
    'Ahmedabad Developer',
  ],
  authors: [{ name: 'Kavyaan Peswani', url: siteUrl }],
  creator: 'Kavyaan Peswani',
  openGraph: {
    type: 'website',
    url: siteUrl,
    title: 'Kavyaan Peswani — Independent Developer & Creative Technologist',
    description: 'Ideas into reality. Explore selected work, hackathon field notes, and capabilities.',
    siteName: 'Kavyaan Peswani',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Kavyaan Peswani — Independent Developer & Creative Technologist',
    description: 'Ideas into reality. Explore selected work, hackathon field notes, and capabilities.',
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
