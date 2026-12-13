import type { Metadata } from 'next';
import Window from '@/components/Window';
import styles from './page.module.css';

export const metadata: Metadata = { title: 'Contact' };

const CONTACT: { label: string; text: string; href: string }[] = [
  { label: 'Email', text: 'malextadili14@gmail.com', href: 'mailto:malextadili14@gmail.com' },
  {
    label: 'LinkedIn',
    text: 'marcus-tadili-063319261',
    href: 'https://www.linkedin.com/in/marcus-tadili-063319261',
  },
  { label: 'GitHub', text: 'Makus014', href: 'https://github.com/Makus014' },
];

export default function ContactPage() {
  return (
    <Window id="contact" title="Contact" titleAs="h1" style={{ maxWidth: 640 }}>
      <div className={styles.fields}>
        {CONTACT.map((field) => (
          <div key={field.label} className={styles.field}>
            <span>{field.label}:</span>
            <span>
              <a href={field.href}>{field.text}</a>
            </span>
          </div>
        ))}
      </div>
    </Window>
  );
}
