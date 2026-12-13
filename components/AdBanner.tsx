import type { CSSProperties } from 'react';
import styles from './AdBanner.module.css';

type AdBannerProps = {
  url: string;
  tagline: string;
  color: string;
  colorDark: string;
  /** Domain shown under the tagline. Defaults to the url without protocol. */
  label?: string;
};

/** Late-90s 468x60 banner ad: one link, animated with hard steps only. */
export default function AdBanner({ url, tagline, color, colorDark, label }: AdBannerProps) {
  const domain = label ?? url.replace(/^https?:\/\//, '').replace(/\/$/, '');
  const vars = { '--ad-a': color, '--ad-b': colorDark } as CSSProperties;
  return (
    <div className={styles.wrap}>
      <a href={url} className={styles.banner} style={vars}>
        <span className={styles.sheenClip} aria-hidden="true">
          <span className={styles.sheen} />
        </span>
        <span className={styles.burst} aria-hidden="true">
          NEW!
        </span>
        <span className={styles.text}>
          <span className={styles.tagline}>{tagline}</span>
          <span className={styles.domain}>{domain}</span>
        </span>
        <span className={styles.button}>
          VISIT <span className={styles.arrow}>▶</span>
        </span>
      </a>
    </div>
  );
}
