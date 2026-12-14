import { withBase } from '@/lib/asset';
import type { ProjectImage, ProjectVideo } from '@/lib/projects';
import ImageGallery from './ImageGallery';
import MediaPlayer from './MediaPlayer';
import styles from './ProjectMedia.module.css';

type ProjectMediaProps = {
  slug: string;
  images?: ProjectImage[];
  logo?: boolean;
  video?: ProjectVideo;
};

/** Media of a side or archive project: a demo video, a logo tile, or screenshots (one frame, or a gallery). */
export default function ProjectMedia({ slug, images, logo, video }: ProjectMediaProps) {
  if (video) {
    return (
      <MediaPlayer
        slug={slug}
        src={withBase(video.src)}
        poster={withBase(video.poster)}
        width={video.width}
        height={video.height}
        label={video.label}
      />
    );
  }
  if (!images || images.length === 0) return null;
  const prefixed = images.map((image) => ({ ...image, src: withBase(image.src) }));
  if (logo) {
    const [image] = prefixed;
    return (
      <div className={styles.logo}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          loading="lazy"
          decoding="async"
          className={styles.logoImage}
        />
      </div>
    );
  }
  return <ImageGallery images={prefixed} />;
}
