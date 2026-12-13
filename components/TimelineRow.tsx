import type { ReactNode } from 'react';
import styles from './TimelineRow.module.css';

type TimelineRowProps = {
  date: string;
  /** Bold lead-in, e.g. the role or degree. */
  role: string;
  /** Plain text that follows the role, e.g. the employer. */
  org: string;
  children: ReactNode;
};

export default function TimelineRow({ date, role, org, children }: TimelineRowProps) {
  return (
    <div className={styles.row}>
      <span className={styles.date}>{date}</span>
      <div className={styles.entry}>
        <strong>{role}</strong>, {org}
        <p className={styles.text}>{children}</p>
      </div>
    </div>
  );
}
