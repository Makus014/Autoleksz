import type { ReactNode } from 'react';
import styles from './Panel.module.css';

type PanelProps = {
  /** "padded" is a content panel with spacing; "flush" has none (used for the timeline rows). */
  variant?: 'padded' | 'flush';
  children: ReactNode;
};

/** Sunken white content panel inside a Window. */
export default function Panel({ variant = 'padded', children }: PanelProps) {
  return (
    <div className={variant === 'padded' ? `${styles.panel} ${styles.padded}` : styles.panel}>
      {children}
    </div>
  );
}
