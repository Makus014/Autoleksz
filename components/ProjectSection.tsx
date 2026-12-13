import type { ReactNode } from 'react';
import styles from './ProjectSection.module.css';

type ProjectSectionProps = {
  title: string;
  /** Heading element for the title. Pick the level that follows the window title. */
  headingLevel?: 2 | 3;
  /** "full" is a project in a project list; "card" is the compact archive card. */
  variant?: 'full' | 'card';
  meta?: string;
  stack?: string[];
  link?: { label: string; href: string };
  children?: ReactNode;
};

export default function ProjectSection({
  title,
  headingLevel = 3,
  variant = 'full',
  meta,
  stack,
  link,
  children,
}: ProjectSectionProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  return (
    <article className={variant === 'card' ? `${styles.project} ${styles.card}` : styles.project}>
      <Heading className={styles.title}>{title}</Heading>
      {meta && <p className={styles.meta}>{meta}</p>}
      <div className={styles.body}>{children}</div>
      {stack && stack.length > 0 && <p className={styles.stack}>{stack.join(', ')}</p>}
      {link && (
        <a href={link.href} className={styles.link}>
          {link.label}
        </a>
      )}
    </article>
  );
}
