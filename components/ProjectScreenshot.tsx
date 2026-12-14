import { withBase } from '@/lib/asset';
import Image from 'next/image';
import styles from './ProjectScreenshot.module.css';

type ProjectScreenshotProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Text in the window title bar (decorative). */
  title?: string;
  /** When set, the screenshot links here. */
  href?: string;
};

/** A screenshot framed as a small retro window, optionally linking to the live site. */
export default function ProjectScreenshot({ src, alt, width, height, title, href }: ProjectScreenshotProps) {
  const image = (
    <Image
      src={withBase(src)}
      alt={alt}
      width={width}
      height={height}
      sizes="(max-width: 900px) 100vw, 900px"
      className={styles.image}
      style={{ aspectRatio: `${width} / ${height}` }}
    />
  );
  return (
    <figure className={styles.frame}>
      {title && (
        <div className={styles.titleBar} aria-hidden="true">
          {title}
        </div>
      )}
      {href ? (
        <a href={href} className={styles.shot}>
          {image}
        </a>
      ) : (
        <div className={styles.shot}>{image}</div>
      )}
    </figure>
  );
}
