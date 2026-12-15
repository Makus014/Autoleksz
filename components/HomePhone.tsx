'use client';

import { withBase } from '@/lib/asset';
import Image from 'next/image';
import Link from 'next/link';
import { useState, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import HowIWork from './HowIWork';
import {
  BeforeThatIcon,
  ContactIcon,
  EmailIcon,
  FolderIcon,
  GitHubIcon,
  LinkedInIcon,
  ResumeIcon,
  SideProjectsIcon,
  ToolsIcon,
} from './PixelIcons';
import { ABOUT, EMAIL_HREF, GITHUB_HREF, LINKEDIN_HREF, PORTRAIT_ALT, RESUME_HREF } from '@/lib/home';
import { NAV_ITEMS } from '@/lib/nav';
import styles from './HomePhone.module.css';

const PAGE_ROWS: { label: string; href: string; icon: ReactNode }[] = [
  { label: 'Work', href: '/work/', icon: <FolderIcon size={16} /> },
  { label: 'Side projects', href: '/side-projects/', icon: <SideProjectsIcon size={16} /> },
  { label: 'Before that', href: '/before-that/', icon: <BeforeThatIcon size={16} /> },
  { label: 'Tools', href: '/tools/', icon: <ToolsIcon size={16} /> },
  { label: 'Contact', href: '/contact/', icon: <ContactIcon size={16} /> },
  { label: 'Résumé', href: RESUME_HREF, icon: <ResumeIcon size={16} /> },
];

const LINK_ROWS: { label: string; href: string; icon: ReactNode }[] = [
  { label: 'LinkedIn', href: LINKEDIN_HREF, icon: <LinkedInIcon size={16} /> },
  { label: 'GitHub', href: GITHUB_HREF, icon: <GitHubIcon size={16} /> },
  { label: 'Email', href: EMAIL_HREF, icon: <EmailIcon size={16} /> },
];

function dubaiTime(): string {
  try {
    return new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Dubai',
    });
  } catch {
    return '';
  }
}

function subscribeClock(onChange: () => void) {
  const timer = setInterval(onChange, 15000);
  return () => clearInterval(timer);
}

/** Dubai time as HH:MM, refreshed every 15s. Empty on the server and during hydration, so no mismatch. */
function useDubaiClock(): string {
  return useSyncExternalStore(subscribeClock, dubaiTime, () => '');
}

/** Home page below 600px: a Pocket PC "Today" screen with its own title bar and soft keys. */
export default function HomePhone() {
  const now = useDubaiClock();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className={styles.screen}>
      <header className={styles.titlebar}>
        <span className={styles.brand}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={styles.flag}>
            <rect x="1" y="2" width="6" height="6" fill="#e0402a" />
            <rect x="9" y="1" width="6" height="6" fill="#3fb34f" />
            <rect x="1" y="9" width="6" height="6" fill="#2f7fe0" />
            <rect x="9" y="8" width="6" height="6" fill="#ffd23f" />
          </svg>
          <span>AutoLeksz</span>
        </span>
        <span className={styles.clock}>{now ? `Dubai ${now}` : 'Dubai'}</span>
      </header>

      <div className={styles.content}>
        <div className={styles.owner}>
          <div className={styles.portrait}>
            <Image
              src={withBase('/portrait.jpg')}
              alt={PORTRAIT_ALT}
              width={1066}
              height={1599}
              sizes="48px"
              priority
              className={styles.image}
            />
          </div>
          <div className={styles.ownerText}>
            <h1 className={styles.name}>Marcus Tadili</h1>
            <p className={styles.role}>Co-founder &amp; CTO</p>
            <p className={styles.place}>Dubai, UAE</p>
          </div>
        </div>

        <div id="about-phone" className={styles.about}>
          <p className={styles.aboutText}>{ABOUT}</p>
        </div>

        <div className={styles.how}>
          <HowIWork id="how-phone" compact />
        </div>

        <nav aria-label="Pages" className={styles.pages}>
          {PAGE_ROWS.map(({ label, href, icon }) => (
            <Link key={label} href={href} className={styles.row}>
              {icon}
              <span>{label}</span>
            </Link>
          ))}
        </nav>

        <nav aria-label="Links" className={styles.links}>
          {LINK_ROWS.map(({ label, href, icon }) => (
            <a key={label} href={href} className={styles.row}>
              {icon}
              <span>{label}</span>
            </a>
          ))}
        </nav>
      </div>

      <div className={styles.softkeys}>
        <div
          id="phone-menu"
          role="group"
          aria-label="Pages menu"
          className={menuOpen ? `${styles.menu} ${styles.menuOpen}` : styles.menu}
        >
          {NAV_ITEMS.map((item) => (
            <Link key={item.href} href={item.href} className={`${styles.row} ${styles.menuRow}`}>
              {item.label}
            </Link>
          ))}
        </div>
        <a href={LINKEDIN_HREF} className={styles.key}>
          LinkedIn
        </a>
        <button
          type="button"
          className={styles.key}
          aria-expanded={menuOpen}
          aria-controls="phone-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          Menu
        </button>
      </div>
    </div>
  );
}
