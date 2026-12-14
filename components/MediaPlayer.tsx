'use client';

import { useEffect, useRef } from 'react';
import styles from './ProjectMedia.module.css';

type MediaPlayerProps = {
  /** Project slug: the title bar shows "<slug>.mp4". */
  slug: string;
  /** Final (base-path-prefixed) video and poster paths. */
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Description of what the video shows, for assistive tech. */
  label: string;
};

/**
 * Demo video in a retro "Media Player" window. It starts on its own (muted, looping) unless the
 * visitor prefers reduced motion. That is decided here in the browser, so the server HTML never
 * carries an autoplay attribute.
 */
export default function MediaPlayer({ slug, src, poster, width, height, label }: MediaPlayerProps) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    el.play().catch(() => {
      // The browser refused to autoplay. The visitor can still press play.
    });
  }, []);

  return (
    <div className={styles.frame}>
      <div aria-hidden="true" className={`${styles.titleBar} ${styles.playerBar}`}>
        <svg width="12" height="12" viewBox="0 0 8 8" aria-hidden="true" className={styles.playerIcon}>
          <rect x="0" y="1" width="8" height="6" fill="#ffffff" />
          <rect x="1" y="2" width="6" height="4" fill="#1a1a1a" />
          <rect x="0" y="2" width="1" height="1" fill="#0b2a7a" />
          <rect x="0" y="4" width="1" height="1" fill="#0b2a7a" />
          <rect x="7" y="2" width="1" height="1" fill="#0b2a7a" />
          <rect x="7" y="4" width="1" height="1" fill="#0b2a7a" />
          <rect x="3" y="3" width="2" height="2" fill="#6ff0c8" />
        </svg>
        <span className={styles.titleText}>{slug}.mp4</span>
      </div>
      <div className={styles.screen}>
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="metadata"
          controls
          poster={poster}
          aria-label={label}
          src={src}
          width={width}
          height={height}
          className={styles.video}
        />
      </div>
    </div>
  );
}
