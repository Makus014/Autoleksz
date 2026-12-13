'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV_ITEMS, isActive } from '@/lib/nav';
import styles from './MenuBar.module.css';

/** The header's menu bar. Client component only so it can read the current route. */
export default function MenuBar() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main" className={styles.menu}>
      {NAV_ITEMS.map((item) => {
        const active = isActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={active ? `${styles.item} ${styles.active}` : styles.item}
          >
            <span className={styles.mnemonic}>{item.label.charAt(0)}</span>
            {item.label.slice(1)}
          </Link>
        );
      })}
    </nav>
  );
}
