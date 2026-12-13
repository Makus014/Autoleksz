import type { ReactNode } from 'react';
import styles from './ProjectSection.module.css';

/** Visible placeholder line for content that does not exist yet. */
export function Todo({ children }: { children: ReactNode }) {
  return <p className={styles.todo}>{children}</p>;
}
