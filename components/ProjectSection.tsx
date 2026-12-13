import type { ReactNode } from 'react';
import AdBanner from './AdBanner';
import ProjectScreenshot from './ProjectScreenshot';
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
  /** Live site: also wrapped around the screenshot. With adTagline it gets an ad banner under it. */
  url?: string;
  urlLabel?: string;
  adTagline?: string;
  adColor?: string;
  adColorDark?: string;
  image?: { src: string; alt: string; width: number; height: number };
  children?: ReactNode;
};

export default function ProjectSection({
  title,
  headingLevel = 3,
  variant = 'full',
  meta,
  stack,
  link,
  url,
  urlLabel,
  adTagline,
  adColor = '#6d28d9',
  adColorDark = '#4c1d95',
  image,
  children,
}: ProjectSectionProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  const siteLabel = urlLabel ?? url?.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return (
    <article className={variant === 'card' ? `${styles.project} ${styles.card}` : styles.project}>
      <Heading className={styles.title}>{title}</Heading>
      {meta && <p className={styles.meta}>{meta}</p>}
      {image && <ProjectScreenshot {...image} title={siteLabel} href={url} />}
      {url && adTagline && (
        <AdBanner url={url} tagline={adTagline} color={adColor} colorDark={adColorDark} label={siteLabel} />
      )}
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
