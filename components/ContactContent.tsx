import type { ReactNode } from 'react';
import Image from 'next/image';
import { withBase } from '@/lib/asset';
import Window from './Window';
import ContactClock from './ContactClock';
import ContactMap from './ContactMap';
import styles from './ContactContent.module.css';

const EMAIL = 'malextadili14@gmail.com';
const LINKEDIN_HREF = 'https://www.linkedin.com/in/marcus-tadili-063319261';
const GITHUB_HREF = 'https://github.com/Makus014';

type Field = { label: string; text: string; href?: string };

const FIELDS: Field[] = [
  { label: 'Name', text: 'Marcus Tadili' },
  { label: 'Role', text: 'Co-founder & CTO' },
  { label: 'Location', text: 'Dubai, United Arab Emirates' },
  { label: 'Email', text: EMAIL, href: `mailto:${EMAIL}` },
  { label: 'LinkedIn', text: 'marcus-tadili-063319261', href: LINKEDIN_HREF },
  { label: 'GitHub', text: 'Makus014', href: GITHUB_HREF },
];

const BUTTONS: { text: string; href: string; external?: boolean }[] = [
  { text: 'Send email ▶', href: `mailto:${EMAIL}` },
  { text: 'Open LinkedIn ▶', href: LINKEDIN_HREF, external: true },
  { text: 'Open GitHub ▶', href: GITHUB_HREF, external: true },
];

const TOPICS = ['Workflow automation', 'AI agents', 'DevOps automation', 'Recruitment tech'];

const EXTERNAL = { target: '_blank', rel: 'noopener' } as const;

function FieldRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>{label}:</span>
      <span className={styles.fieldValue}>{children}</span>
    </div>
  );
}

/**
 * Contact windows: Address Book, Location (with a live Dubai clock) and Talk to me about. The page
 * route makes the first window the h1; `embedded` (the Explorer tab) uses h2 and suffixes the ids.
 */
export default function ContactContent({ embedded = false }: { embedded?: boolean }) {
  const sfx = embedded ? '-tab' : '';
  return (
    <div className={embedded ? `${styles.layout} ${styles.embedded}` : styles.layout}>
      <Window
        id={`contact${sfx}`}
        title="Address Book – Marcus Tadili"
        titleAs={embedded ? 'h2' : 'h1'}
        style={{ flex: '1 1 min(460px, 100%)', minWidth: 0 }}
      >
        <div className={styles.book}>
          <div className={styles.portrait}>
            <Image
              src={withBase('/portrait.jpg')}
              alt="Marcus Tadili"
              width={1066}
              height={1599}
              sizes="120px"
              className={styles.portraitImage}
            />
          </div>
          <div className={styles.fields}>
            {FIELDS.map((field) => (
              <FieldRow key={field.label} label={field.label}>
                {field.href ? (
                  <a href={field.href} {...(field.href.startsWith('http') ? EXTERNAL : {})}>
                    {field.text}
                  </a>
                ) : (
                  field.text
                )}
              </FieldRow>
            ))}
          </div>
          <div className={styles.buttons}>
            {BUTTONS.map((button) => (
              <a
                key={button.text}
                href={button.href}
                className={styles.button}
                {...(button.external ? EXTERNAL : {})}
              >
                {button.text}
              </a>
            ))}
          </div>
        </div>
      </Window>

      <div className={styles.side}>
        <Window id={`location${sfx}`} title="Location" style={{ minWidth: 0 }}>
          <div className={styles.body}>
            <div className={styles.map}>
              <ContactMap className={styles.mapSvg} />
            </div>
            <p className={styles.place}>Dubai, UAE</p>
            <FieldRow label="Time zone">Gulf Standard Time (UTC+4)</FieldRow>
            <FieldRow label="Local time">
              <ContactClock className={styles.clock} />
            </FieldRow>
          </div>
        </Window>

        <Window id={`topics${sfx}`} title="Talk to me about" style={{ minWidth: 0 }}>
          <div className={`${styles.body} ${styles.topics}`}>
            <p className={styles.topicsIntro}>Send me an email about any of these:</p>
            <ul className={styles.topicList}>
              {TOPICS.map((topic) => (
                <li key={topic}>
                  <span aria-hidden="true" className={styles.bullet} />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </Window>
      </div>
    </div>
  );
}
