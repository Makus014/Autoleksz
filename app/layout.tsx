import type { Metadata, Viewport } from 'next';
import { Pixelify_Sans } from 'next/font/google';
import SiteFrame from '@/components/SiteFrame';
import './globals.css';

const pixel = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['500', '700'],
  display: 'swap',
  variable: '--font-pixel',
});

const siteName = 'AutoLeksz';
const description =
  'Marcus Tadili, Co-founder & CTO in Dubai. Workflow automation, AI agents and the APIs around them.';
const ogAlt = 'Marcus Tadili, Co-founder & CTO, in a dark suit and purple tie, on a teal card that reads AutoLeksz';

// TODO: no domain yet. Replace with the real site URL once one exists; until then
// the Vercel production URL (when set at build time) or localhost is used so the
// Open Graph and Twitter image URLs resolve.
const siteUrl = process.env.PAGES_BASE_PATH
  ? `https://makus014.github.io${process.env.PAGES_BASE_PATH}`
  : process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s · ${siteName}` },
  description,
  openGraph: {
    type: 'website',
    siteName,
    title: siteName,
    description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description,
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: ogAlt }],
  },
};

export const viewport: Viewport = {
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={pixel.variable}>
      <body>
        <SiteFrame>{children}</SiteFrame>
      </body>
    </html>
  );
}
