import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { assetPath } from '@/lib/asset-path';
import { Header, Footer } from '@/components/shell';
import { PhotoViewer } from '@/components/photo-viewer';
import './globals.css';
import './refinements.css';

const barlow = localFont({ src: '../../public/fonts/barlow-condensed-700.ttf', weight: '700', variable: '--font-barlow', display: 'swap' });
const inter = localFont({ src: [
  { path: '../../public/fonts/inter-400.ttf', weight: '400 600' },
  { path: '../../public/fonts/inter-700.ttf', weight: '700 900' },
], variable: '--font-inter', display: 'swap' });

export const metadata: Metadata = {
  title: { default: 'Team Maverick — Engineered with intent.', template: '%s | Team Maverick' },
  description: 'Meet Team Maverick, the Formula Student team from PVG’s College of Engineering and Technology, Pune. Explore Avira 2.0, our engineering, and the people behind the car.',
  icons: { icon: assetPath('/images/logo-trimmed.png') },
};
export const viewport: Viewport = { themeColor: '#0d1010' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${barlow.variable} ${inter.variable}`}><body><PhotoViewer><a className="skip-link" href="#main">Skip to content</a><Header />{children}<Footer /></PhotoViewer></body></html>;
}
