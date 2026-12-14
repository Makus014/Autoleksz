'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, isActive } from '@/lib/nav';
import styles from './Taskbar.module.css';
import XpTaskbar from './XpTaskbar';

/**
 * Bottom taskbar. From 600px up it is the XP taskbar (XpTaskbar) on every route. Below 600px other
 * routes keep the plain bar here: Start label, one button per page and the location, scrolling
 * sideways inside itself so every link stays reachable. The phone home has its own soft keys, so
 * it shows no taskbar at all.
 */
export default function Taskbar() {
  const pathname = usePathname();
  const home = isActive(pathname, '/');
  return (
    <>
      <nav
        aria-label="Sections"
        className={home ? `${styles.taskbar} ${styles.phoneHidden}` : styles.taskbar}
      >
        <span className={styles.start}>Start</span>
        {NAV_ITEMS.map((item) => {
          const active = isActive(pathname, item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={active ? `${styles.link} ${styles.active}` : styles.link}
            >
              {item.short}
            </Link>
          );
        })}
        <span className={styles.place}>Dubai</span>
      </nav>
      <XpTaskbar />
    </>
  );
}
