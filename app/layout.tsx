import type { Metadata, Viewport } from 'next';
import { Pixelify_Sans } from 'next/font/google';
import Header from '@/components/Header';
import Pet from '@/components/Pet';
import Taskbar from '@/components/Taskbar';
import styles from './layout.module.css';
import './globals.css';

const pixel = Pixelify_Sans({
  subsets: ['latin'],
  weight: ['500', '700'],
  display: 'swap',
  variable: '--font-pixel',
});

const siteName = 'AutoLeksz';
const description =
  'Marcus Tadili, software engineer in Dubai. Workflow automation, AI agents and the APIs around them.';
const portraitAlt = 'Marcus Tadili in a dark suit and purple tie, arms crossed';

// TODO: no domain yet. Replace with the real site URL once one exists; until then
// the Vercel production URL (when set at build time) or localhost is used so the
// Open Graph and Twitter image URLs resolve.
const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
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
    images: [{ url: '/portrait.jpg', width: 1066, height: 1599, alt: portraitAlt }],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteName,
    description,
    images: [{ url: '/portrait.jpg', alt: portraitAlt }],
  },
};

export const viewport: Viewport = {
  colorScheme: 'light',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={pixel.variable}>
      <body>
        <div className={styles.desktop}>
          <Pet />
          <Header />
          <main className={styles.main}>{children}</main>
          <Taskbar />
        </div>
      </body>
    </html>
  );
}
