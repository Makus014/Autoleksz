import type { ReactNode } from 'react';
import type { ProjectImage, ProjectVideo } from '@/lib/projects';
import AdBanner from './AdBanner';
import ProjectMedia from './ProjectMedia';
import ProjectScreenshot from './ProjectScreenshot';
import styles from './ProjectSection.module.css';

type ProjectSectionProps = {
  title: string;
  /** Project slug (the demo video's title bar shows "<slug>.mp4"). */
  slug?: string;
  /** Heading element for the title. Pick the level that follows the window title. */
  headingLevel?: 2 | 3;
  meta?: string;
  stack?: string[];
  link?: { label: string; href: string };
  /** Live site: also wrapped around the screenshot. With adTagline it gets an ad banner under it. */
  url?: string;
  urlLabel?: string;
  adTagline?: string;
  adColor?: string;
  adColorDark?: string;
  /** Work page screenshot: sits above the text and links to the live site. */
  image?: ProjectImage;
  /** Side and archive media: after the stack line, before the link. */
  images?: ProjectImage[];
  logo?: boolean;
  video?: ProjectVideo;
  children?: ReactNode;
};

export default function ProjectSection({
  title,
  slug = '',
  headingLevel = 3,
  meta,
  stack,
  link,
  url,
  urlLabel,
  adTagline,
  adColor = '#6d28d9',
  adColorDark = '#4c1d95',
  image,
  images,
  logo,
  video,
  children,
}: ProjectSectionProps) {
  const Heading = `h${headingLevel}` as 'h2' | 'h3';
  const siteLabel = urlLabel ?? url?.replace(/^https?:\/\//, '').replace(/\/$/, '');
  return (
    <article className={styles.project}>
      <Heading className={styles.title}>{title}</Heading>
      {meta && <p className={styles.meta}>{meta}</p>}
      {image && <ProjectScreenshot {...image} title={siteLabel} href={url} />}
      {url && adTagline && (
        <AdBanner url={url} tagline={adTagline} color={adColor} colorDark={adColorDark} label={siteLabel} />
      )}
      <div className={styles.body}>{children}</div>
      {stack && stack.length > 0 && <p className={styles.stack}>{stack.join(', ')}</p>}
      <ProjectMedia slug={slug} images={images} logo={logo} video={video} />
      {link && (
        <p className={styles.link}>
          <a href={link.href}>{link.label}</a>
        </p>
      )}
    </article>
  );
}
