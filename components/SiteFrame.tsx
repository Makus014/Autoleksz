'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { isActive } from '@/lib/nav';
import Pet from './Pet';
import TopBar from './TopBar';
import Taskbar from './Taskbar';
import styles from './SiteFrame.module.css';

/**
 * The desktop frame around every page: pet, top bar, page content, taskbar. Client component only
 * so the home page can drop its page padding and the pet on phones, where it renders the phone
 * screen instead (the route is known at build time, so this is right in the static HTML).
 */
export default function SiteFrame({ children }: { children: ReactNode }) {
  const home = isActive(usePathname(), '/');
  return (
    <div className={home ? `${styles.desktop} ${styles.home}` : styles.desktop}>
      <div className={styles.pet}>
        <Pet />
      </div>
      <TopBar />
      <main className={styles.main}>{children}</main>
      <Taskbar />
    </div>
  );
}
