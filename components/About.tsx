import Image from 'next/image';
import Window from './Window';
import styles from './About.module.css';

const LINKS = [
  { label: 'GitHub', href: 'https://github.com/Makus014' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/marcus-tadili-063319261' },
  { label: 'Email', href: 'mailto:malextadili14@gmail.com' },
];

/** Home page window. The person's name is the page's h1; the title bar is a plain label. */
export default function About() {
  return (
    <Window id="about" title="About – Marcus Tadili" titleAs="span" controls>
      <div className={styles.content}>
        <div className={styles.photo}>
          <Image
            src="/portrait.jpg"
            alt="Marcus Tadili in a dark suit and purple tie, arms crossed"
            width={1066}
            height={1599}
            sizes="220px"
            priority
            className={styles.image}
          />
        </div>
        <div className={styles.text}>
          <h1 className={styles.name}>Marcus Tadili</h1>
          <p className={styles.tagline}>Software engineer in Dubai.</p>
          <p className={styles.about}>
            I build and run automation in production. I built and maintain a WhatsApp-based
            candidate onboarding platform for a UK staffing group, from first design through MVP to
            live use. I start from the business problem, research before building a proof of
            concept, and plan the architecture and workflow before implementation. I use AI agents
            for testing and monitoring, and I work with GDPR, ISO 27001 and Meta/Twilio messaging
            compliance.
          </p>
          <div className={styles.buttons}>
            {LINKS.map((link) => (
              <a key={link.label} href={link.href} className={styles.button}>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Window>
  );
}
