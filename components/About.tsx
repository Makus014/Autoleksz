import Window from './Window';
import PortraitFrame from './PortraitFrame';
import styles from './About.module.css';

export default function About() {
  return (
    <Window id="about" title="About – Marcus Tadili" controls>
      <div className={styles.content}>
        <PortraitFrame />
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
            <a className={styles.button} href="https://github.com/Makus014">
              GitHub
            </a>
            <a
              className={styles.button}
              href="https://www.linkedin.com/in/marcus-tadili-063319261"
            >
              LinkedIn
            </a>
            <a className={styles.button} href="mailto:malextadili14@gmail.com">
              Email
            </a>
          </div>
        </div>
      </div>
    </Window>
  );
}
