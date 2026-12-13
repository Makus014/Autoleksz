import Image from 'next/image';
import styles from './PortraitFrame.module.css';

export default function PortraitFrame() {
  return (
    <div className={styles.frame}>
      <Image
        src="/portrait.jpg"
        alt="Marcus Tadili in a dark suit and purple tie, arms crossed"
        width={1066}
        height={1599}
        unoptimized
        priority
        className={styles.image}
      />
    </div>
  );
}
