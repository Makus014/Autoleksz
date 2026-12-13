'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, isActive } from '@/lib/nav';
import styles from './Taskbar.module.css';

/**
 * Bottom taskbar: Start label, one button per page, and the location. Under 600px it scrolls
 * sideways inside itself so every link stays reachable. On the home page it is hidden below 600px,
 * where the phone screen has its own soft keys.
 */
export default function Taskbar() {
  const pathname = usePathname();
  const home = isActive(pathname, '/');
  return (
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
  );
}
