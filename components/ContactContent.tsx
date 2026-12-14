import Window from './Window';
import styles from './ContactContent.module.css';

const CONTACT: { label: string; text: string; href: string }[] = [
  { label: 'Email', text: 'malextadili14@gmail.com', href: 'mailto:malextadili14@gmail.com' },
  {
    label: 'LinkedIn',
    text: 'marcus-tadili-063319261',
    href: 'https://www.linkedin.com/in/marcus-tadili-063319261',
  },
  { label: 'GitHub', text: 'Makus014', href: 'https://github.com/Makus014' },
];

/** Contact fields. `embedded` drops the Window (the h1 title bar) for the Explorer tab. */
export default function ContactContent({ embedded = false }: { embedded?: boolean }) {
  const fields = (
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
  );
  if (embedded) return fields;
  return (
    <Window id="contact" title="Contact" titleAs="h1" style={{ maxWidth: 640 }}>
      {fields}
    </Window>
  );
}
