import type { ReactNode } from 'react';
import styles from './Window.module.css';

type WindowProps = {
  id: string;
  title: string;
  /** Show the decorative _ □ × boxes in the title bar. */
  controls?: boolean;
  className?: string;
  children: ReactNode;
};

export default function Window({ id, title, controls = false, className, children }: WindowProps) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={className ? `${styles.window} ${className}` : styles.window}
    >
      <div className={controls ? `${styles.titlebar} ${styles.withControls}` : styles.titlebar}>
        <h2 id={titleId} className={styles.title}>
          {title}
        </h2>
        {controls && (
          <span aria-hidden="true" className={styles.controls}>
            <span className={styles.control}>_</span>
            <span className={styles.control}>□</span>
            <span className={styles.control}>×</span>
          </span>
        )}
      </div>
      {children}
    </section>
  );
}
