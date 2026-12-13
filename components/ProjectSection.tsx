import type { ReactNode } from 'react';
import styles from './ProjectSection.module.css';

type ProjectSectionProps = {
  title: string;
  meta?: string;
  stack?: string[];
  children?: ReactNode;
};

export default function ProjectSection({ title, meta, stack, children }: ProjectSectionProps) {
  return (
    <article className={styles.project}>
      <h3 className={styles.title}>{title}</h3>
      {meta && <p className={styles.meta}>{meta}</p>}
      <div className={styles.body}>{children}</div>
      {stack && stack.length > 0 && <p className={styles.stack}>{stack.join(', ')}</p>}
    </article>
  );
}
