import { withBase } from '@/lib/asset';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import HowIWork from './HowIWork';
import {
  BeforeThatIcon,
  ContactIcon,
  EmailIcon,
  FolderIcon,
  GitHubIcon,
  LinkedInIcon,
  SideProjectsIcon,
  ToolsIcon,
} from './PixelIcons';
import { ABOUT, EMAIL_HREF, GITHUB_HREF, LINKEDIN_HREF, PORTRAIT_ALT } from '@/lib/home';
import styles from './HomeDesktop.module.css';

type DesktopIcon = { label: string; href: string; icon: ReactNode };

const ICONS: DesktopIcon[] = [
  { label: 'Work', href: '/work/', icon: <FolderIcon size={32} /> },
  { label: 'Side projects', href: '/side-projects/', icon: <SideProjectsIcon size={32} /> },
  { label: 'Before that', href: '/before-that/', icon: <BeforeThatIcon size={32} /> },
  { label: 'Tools', href: '/tools/', icon: <ToolsIcon size={32} /> },
  { label: 'Contact', href: '/contact/', icon: <ContactIcon size={32} /> },
  { label: 'LinkedIn', href: LINKEDIN_HREF, icon: <LinkedInIcon size={32} /> },
  { label: 'GitHub', href: GITHUB_HREF, icon: <GitHubIcon size={32} /> },
  { label: 'Email', href: EMAIL_HREF, icon: <EmailIcon size={32} /> },
];

/** Home page at 600px and wider: desktop icons, the System Properties window and the copy dialog. */
export default function HomeDesktop() {
  return (
    <div className={styles.root}>
      <nav aria-label="Desktop" className={styles.icons}>
        {ICONS.map(({ label, href, icon }) => {
          const content = (
            <>
              {icon}
              <span className={styles.iconLabel}>{label}</span>
            </>
          );
          return href.startsWith('/') ? (
            <Link key={label} href={href} className={styles.icon}>
              {content}
            </Link>
          ) : (
            <a key={label} href={href} className={styles.icon}>
              {content}
            </a>
          );
        })}
      </nav>

      <section id="about" aria-labelledby="about-title" className={styles.window}>
        <div className={styles.titlebar}>
          <h2 id="about-title" className={styles.title}>
            System Properties – Marcus Tadili
          </h2>
          <span aria-hidden="true" className={styles.controls}>
            <span className={styles.control}>_</span>
            <span className={styles.control}>□</span>
            <span className={styles.control}>×</span>
          </span>
        </div>
        <div className={styles.windowBody}>
          <div aria-hidden="true" className={styles.tabs}>
            <span className={styles.tab}>General</span>
          </div>
          <div className={styles.panel}>
            <div className={styles.photo}>
              <Image
                src={withBase('/portrait.jpg')}
                alt={PORTRAIT_ALT}
                width={1066}
                height={1599}
                sizes="200px"
                priority
                className={styles.image}
              />
            </div>
            <div className={styles.text}>
              <div>
                <p className={styles.registered}>Registered to:</p>
                <div className={styles.owner}>
                  <h1 className={styles.name}>Marcus Tadili</h1>
                  <p className={styles.line}>Software Engineer</p>
                  <p className={styles.line}>Dubai, UAE</p>
                </div>
              </div>
              <div aria-hidden="true" className={styles.rule} />
              <p className={styles.line}>{ABOUT}</p>
              <div className={styles.education}>
                <p className={styles.line}>BSc (Hons) Creative Computing, Bath Spa University</p>
                <p className={styles.line}>First Class Honours · Academic Gold Medalist</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className={styles.side}>
        <HowIWork id="how" />
      </div>
    </div>
  );
}
