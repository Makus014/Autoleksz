import styles from './Taskbar.module.css';

const LINKS = [
  { href: '#about', label: 'About', pressed: true },
  { href: '#work', label: 'Work' },
  { href: '#side', label: 'Side' },
  { href: '#before', label: 'Before' },
  { href: '#tools', label: 'Tools' },
  { href: '#contact', label: 'Contact' },
];

export default function Taskbar() {
  return (
    <nav aria-label="Sections" className={styles.taskbar}>
      <span className={styles.start}>Start</span>
      {LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className={link.pressed ? `${styles.link} ${styles.pressed}` : styles.link}
        >
          {link.label}
        </a>
      ))}
      <span className={styles.clock}>Dubai</span>
    </nav>
  );
}
