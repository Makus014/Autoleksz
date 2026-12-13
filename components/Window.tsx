import type { CSSProperties, ReactNode } from 'react';
import styles from './Window.module.css';

type WindowProps = {
  id: string;
  title: string;
  /**
   * Element used for the title. Each page has exactly one h1: the title of its first window,
   * or the person's name inside the About window (then the title bar is a plain span).
   */
  titleAs?: 'h1' | 'h2' | 'span';
  /** Show the decorative _ □ × boxes in the title bar. */
  controls?: boolean;
  style?: CSSProperties;
  children: ReactNode;
};

export default function Window({
  id,
  title,
  titleAs: Title = 'h2',
  controls = false,
  style,
  children,
}: WindowProps) {
  const titleId = `${id}-title`;
  return (
    <section id={id} aria-labelledby={titleId} className={styles.window} style={style}>
      <div className={controls ? `${styles.titlebar} ${styles.withControls}` : styles.titlebar}>
        <Title id={titleId} className={styles.title}>
          {title}
        </Title>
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
