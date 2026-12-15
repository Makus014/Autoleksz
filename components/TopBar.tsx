'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isActive } from '@/lib/nav';
import { RESUME_HREF } from '@/lib/home';
import { GitHubMark, ResumeIcon } from './PixelIcons';
import styles from './TopBar.module.css';

/**
 * Slim sticky top bar on every page: logo and wordmark linking home, plus the GitHub and LinkedIn
 * call-to-action buttons (GitHub is a 44px icon button, Résumé a grey button that opens /resume,
 * LinkedIn the navy primary). Pages are reached
 * from the taskbar. Client component only so it can read
 * the route: on the home page it is hidden below 600px, where the phone screen has its own title bar.
 */
export default function TopBar() {
  const pathname = usePathname();
  const home = isActive(pathname, '/');
  const resume = isActive(pathname, RESUME_HREF);
  return (
    <header className={home ? `${styles.topbar} ${styles.phoneHidden}` : styles.topbar}>
      <Link
        href="/"
        aria-label="AutoLeksz, home"
        aria-current={home ? 'page' : undefined}
        className={styles.home}
      >
        <svg width="28" height="28" viewBox="0 0 14 14" aria-hidden="true" className={styles.logo}>
          <rect x="0" y="0" width="14" height="10" fill="#1a1a1a" />
          <rect x="1" y="1" width="12" height="8" fill="#0b2a7a" />
          <rect x="2" y="2" width="2" height="1" fill="#6ff0c8" />
          <rect x="5" y="2" width="5" height="1" fill="#ffffff" />
          <rect x="2" y="4" width="7" height="1" fill="#ffffff" />
          <rect x="2" y="6" width="4" height="1" fill="#ffffff" />
          <rect x="7" y="6" width="1" height="2" fill="#6ff0c8" />
          <rect x="5" y="10" width="4" height="2" fill="#808080" />
          <rect x="3" y="12" width="8" height="2" fill="#1a1a1a" />
        </svg>
        <span className={styles.wordmark}>AutoLeksz</span>
      </Link>
      <div className={styles.actions}>
        <a
          href="https://github.com/Makus014"
          aria-label="GitHub"
          className={`${styles.cta} ${styles.secondary} ${styles.iconOnly}`}
        >
          <GitHubMark size={26} />
        </a>
        <Link
          href={RESUME_HREF}
          aria-current={resume ? 'page' : undefined}
          className={`${styles.cta} ${styles.secondary}`}
        >
          <ResumeIcon size={20} />
          Résumé
        </Link>
        <a
          href="https://www.linkedin.com/in/marcus-tadili-063319261"
          className={`${styles.cta} ${styles.primary}`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={styles.in}>
            <rect x="0" y="0" width="16" height="16" fill="#ffffff" />
            <rect x="3" y="3" width="2" height="2" fill="#0b2a7a" />
            <rect x="3" y="6" width="2" height="7" fill="#0b2a7a" />
            <rect x="7" y="6" width="2" height="7" fill="#0b2a7a" />
            <rect x="9" y="6" width="3" height="2" fill="#0b2a7a" />
            <rect x="11" y="8" width="2" height="5" fill="#0b2a7a" />
          </svg>
          LinkedIn
        </a>
      </div>
    </header>
  );
}
