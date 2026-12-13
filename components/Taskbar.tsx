'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, isActive } from '@/lib/nav';
import styles from './Taskbar.module.css';

/** Bottom taskbar: Start label, one button per page, and the location. Hides the buttons on narrow screens. */
export default function Taskbar() {
  const pathname = usePathname();
  return (
    <nav aria-label="Sections" className={styles.taskbar}>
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
