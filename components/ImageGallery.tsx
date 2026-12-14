'use client';

import { useState } from 'react';
import type { ProjectImage } from '@/lib/projects';
import styles from './ProjectMedia.module.css';

/**
 * Screenshots in a retro window: the main frame (title bar shows the file name) and, with more than
 * one image, a row of thumbnails. Clicking a thumbnail puts that image in the main frame.
 * `images` already carry their final (base-path-prefixed) src.
 */
export default function ImageGallery({ images }: { images: ProjectImage[] }) {
  const [main, setMain] = useState(0);
  const current = images[main];
  const thumbs = images.map((image, index) => ({ image, index })).filter((t) => t.index !== main);
  return (
    <figure aria-label="Screenshots" className={styles.frame}>
      <div aria-hidden="true" className={styles.titleBar}>
        <span className={styles.titleText}>{current.src.split('/').pop()}</span>
      </div>
      <div className={styles.screen}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={current.alt}
          width={current.width}
          height={current.height}
          loading="lazy"
          decoding="async"
          className={styles.image}
        />
      </div>
      {thumbs.length > 0 && (
        <div className={styles.thumbs}>
          {thumbs.map(({ image, index }) => (
            <button
              key={image.src}
              type="button"
              className={styles.thumb}
              aria-label={`Show larger: ${image.alt}`}
              onClick={() => setMain(index)}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt=""
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                className={styles.thumbImage}
              />
            </button>
          ))}
        </div>
      )}
    </figure>
  );
}
