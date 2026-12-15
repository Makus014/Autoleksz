'use client';

import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { isActive } from '@/lib/nav';
import { DesktopProvider } from './DesktopProvider';
import Pet from './Pet';
import TopBar from './TopBar';
import Taskbar from './Taskbar';
import styles from './SiteFrame.module.css';

/**
 * The desktop frame around every page: pet, top bar, page content, taskbar. Client component so it
 * can read the route (known at build time, so it is right in the static HTML) and hold the XP
 * desktop's window state, shared between the home desktop and the taskbar.
 * On the home page the pet lives inside the desktop itself (under the windows), and from 600px up
 * the frame is exactly one viewport tall: top bar, desktop, taskbar.
 * The pet, top bar and taskbar carry `data-print-hide` (hidden by a rule in globals.css), and the
 * frame drops its teal background and padding when printed, so any page prints as plain content.
 */
export default function SiteFrame({ children }: { children: ReactNode }) {
  const home = isActive(usePathname(), '/');
  return (
    <DesktopProvider>
      <div className={home ? `${styles.desktop} ${styles.home}` : styles.desktop}>
        {!home && (
          <div className={styles.pet} data-print-hide>
            <Pet />
          </div>
        )}
        <div className={styles.chrome} data-print-hide>
          <TopBar />
        </div>
        <main className={styles.main}>{children}</main>
        <div className={styles.chrome} data-print-hide>
          <Taskbar />
        </div>
      </div>
    </DesktopProvider>
  );
}
