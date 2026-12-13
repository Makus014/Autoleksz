import type { Metadata } from 'next';
import { Pixelify_Sans } from 'next/font/google';
import './globals.css';

const pixel = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['500', '700'],
  display: 'swap',
  variable: '--font-pixel',
});

const title = 'Marcus Tadili';
const description =
  'Marcus Tadili, software engineer in Dubai. Workflow automation, AI agents and the APIs around them.';

// TODO: no domain yet. Replace with the real site URL once one exists; until then
// the Vercel production URL (when set at build time) or localhost is used so the
// Open Graph and Twitter image URLs resolve.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  openGraph: {
    type: 'website',
    title,
    description,
    images: [
      {
        url: '/portrait.jpg',
        width: 1066,
        height: 1599,
        alt: 'Marcus Tadili in a dark suit and purple tie, arms crossed',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/portrait.jpg'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={pixel.variable}>
      <body>{children}</body>
    </html>
  );
}
