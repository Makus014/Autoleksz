import { IBM_Plex_Mono, VT323 } from 'next/font/google';
import ResumePrintButton from './ResumePrintButton';
import styles from './ResumeContent.module.css';

const body = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
});

const heading = VT323({
  subsets: ['latin'],
  weight: '400',
  display: 'swap',
});

type Entry = {
  company?: string;
  title: string;
  dates?: string;
  bullets: string[];
};

const ABOUT =
  'Software engineer building and running automation in production. Built and maintain a WhatsApp-based candidate onboarding platform for a UK staffing group, from first design through MVP to live use. Start from the business problem, research before building a proof of concept, and plan architecture and workflow before implementation. Use AI agents for testing and monitoring. Experienced with GDPR, ISO 27001 and Meta/Twilio messaging compliance.';

const EXPERIENCE: Entry[] = [
  {
    company: 'Horizon Consultancy',
    title: 'Lead Engineer — Onboardly Ltd',
    dates: 'March 2026 – Present · Remote',
    bullets: [
      'Designed and built Onboardly, a WhatsApp platform that collects candidate compliance documents (DBS, Right to Work, HCPC, references, training certificates), checks them with OCR (Mindee) and AI, and produces a compliance pack PDF.',
      'Wrote the architecture, documentation and delivery plan for the whole onboarding process, from first contact to the finished compliance pack.',
      'Built the conversation engine as an XState state machine, with OpenAI interpreting what candidates write. It gets consent before anything else, asks for one document at a time, answers candidate questions, and passes the chat to a recruiter and back.',
      'Built document gathering with OCR and OpenAI checks. Results the system is unsure about go to a recruiter to review instead of being rejected automatically.',
      'Built and automated referee chasing: reference requests go out by email, personal email addresses are flagged, and referees are chased until they reply. Each reply is validated to check it meets the reference requirements.',
      'Built the chase sweep, an hourly scheduled job that sends WhatsApp reminders through Meta-approved templates at the frequency each consultant chooses.',
      'Built to GDPR and Meta/Twilio WhatsApp rules: consent records, an audit log of every action, data erasure, template-only messages outside the 24-hour window, and opt-out handling.',
      'Releases move from develop to staging to production, with test-gated merges and rollback, so everything is tested and compliant before it goes live.',
      'Stored candidate documents in AWS S3 with encryption at rest.',
      'Used Supabase for the user database and authentication.',
      'Used Resend for outbound and inbound email, so referee replies are captured automatically, with error alert emails when a step in the process fails.',
      'Stack: Next.js, TypeScript, XState, Supabase (Postgres), Twilio, OpenAI, Mindee, Resend, AWS S3, Stripe, Vercel.',
    ],
  },
  {
    title: 'Partner API integration — Acquire Talent',
    bullets: [
      "Designed and built the Partner REST API that connects Acquire Talent's Aura platform to Onboardly, so their recruiters run candidate onboarding from inside their own system.",
      'Endpoints cover creating and starting candidates, tracking progress, downloading checked documents and the compliance pack, managing references, sending WhatsApp messages, and letting a recruiter take over a chat.',
      'Made it safe to retry: API keys scoped to each agency, required idempotency keys so a repeated request never creates a duplicate candidate, per-key rate limits, and one consistent error format.',
      'Published developer documentation (a public docs site generated from the route code, plus a Postman collection) and a contract test suite that runs against the live API after every change.',
    ],
  },
  {
    title: 'Co-founder & CTO — Matech LLC',
    dates: 'March 2026 – Present · Dubai',
    bullets: [
      'Co-founded an early-stage startup and built its platform end to end as the sole engineer.',
      'Built a device management system and an Android agent app for remotely onboarding and managing hardware in the field.',
    ],
  },
  {
    title: 'Team Lead, Registration Staff — World Governments Summit 2026',
    dates: 'November 2025 – February 2026 · Dubai',
    bullets: [
      'Served as primary point of contact for focal points and stakeholders, working with PMOs to align registration processes for the summit.',
      'Led the registration team and reported daily registered and expected attendee numbers to flag gaps and actions.',
      'Registered and verified participants in Salesforce, including manual registration for over 600 participants.',
      'Tracked and validated registrations in Excel, using Power Query and XLOOKUP to remove duplicates and Pivot Tables to break down participants by stream.',
    ],
  },
  {
    title: 'Software Developer — DSAM Tech Hub Trading LLC | Dahabshiil Electronics',
    dates: 'September 2024 – March 2025',
    bullets: [
      'Authored a Business Requirements Document for a tool that reduces manual marketing work, letting the marketing team generate multiple outputs from one operation.',
      'Designed and deployed a retail application end to end, from concept to production, serving as software architect.',
      'Built the cross-platform mobile app (Android and iOS) in Flutter and the website in WordPress, connecting the WordPress database to the app through secure APIs.',
      'Built an affiliate marketing website and produced its content: video editing, posters and graphics.',
    ],
  },
  {
    title: 'Android Developer — Apex Computer Solution Co. L.L.C.',
    dates: 'February 2023 – August 2023',
    bullets: [
      'Built an integrated testing environment that connects to the main Android application through explicit intents, so features could be tested against the real app.',
      'Wrote API response handling with JsonObject and Gson to parse responses and identify parameter types.',
      'Built AmountHelper, a reusable component for amount entry calculations and currency detection.',
      'Worked in an Agile Scrum team, with daily stand-ups to track blockers and progress.',
    ],
  },
];

const SKILLS: { label: string; text: string }[] = [
  { label: 'Languages:', text: 'TypeScript, JavaScript, Python, Kotlin, Java, Dart' },
  { label: 'Frameworks:', text: 'Next.js, Node.js, XState, Flutter' },
  {
    label: 'Data & infrastructure:',
    text: 'Supabase (Postgres), AWS S3, Vercel, Railway, CI/CD with staged releases and rollback',
  },
  {
    label: 'Integrations:',
    text: 'Twilio, Meta WhatsApp Business, OpenAI, Mindee OCR, Stripe',
  },
  {
    label: 'API design:',
    text: 'REST, idempotency, rate limiting, API key scoping, contract testing, generated API docs',
  },
  {
    label: 'Agentic workflows:',
    text: 'designing and building multi-step AI agent workflows with LLM decision-making, tool calling, scheduled automation and human-in-the-loop review',
  },
  { label: 'Compliance:', text: 'GDPR, ISO 27001, Meta/Twilio messaging rules' },
  {
    label: 'Focus areas:',
    text: 'Workflow automation, AI agents, DevOps automation, recruitment tech',
  },
];

/**
 * The résumé as a sheet of dot-matrix continuous-form paper on the desktop. The paper chrome (bands,
 * tractor-feed holes, printer slot, button) is screen-only; printing gives plain black-on-white text.
 * The contact links show their URL as their text, so nothing extra is needed to print them.
 */
export default function ResumeContent() {
  return (
    <div className={`${styles.page} ${body.className}`}>
      <div className={styles.toolbar}>
        <ResumePrintButton />
      </div>
      <div className={styles.slot} aria-hidden="true" />
      <article className={styles.paper}>
        <header className={styles.header}>
          <h1 className={`${styles.name} ${heading.className}`}>Marcus Alexander L. Tadili</h1>
          <p className={styles.role}>Co-founder &amp; CTO</p>
          <p className={styles.contact}>
            Dubai, UAE ·{' '}
            <a href="mailto:malextadili14@gmail.com">malextadili14@gmail.com</a> ·{' '}
            <a
              href="https://www.linkedin.com/in/marcus-tadili-063319261"
              target="_blank"
              rel="noopener noreferrer"
            >
              linkedin.com/in/marcus-tadili-063319261
            </a>{' '}
            ·{' '}
            <a href="https://github.com/Makus014" target="_blank" rel="noopener noreferrer">
              github.com/Makus014
            </a>
          </p>
        </header>

        <section className={styles.section}>
          <h2 className={`${styles.sectionTitle} ${heading.className}`}>ABOUT ME</h2>
          <p className={styles.about}>{ABOUT}</p>
        </section>

        <section className={styles.section}>
          <h2 className={`${styles.sectionTitle} ${heading.className}`}>EXPERIENCE</h2>
          {EXPERIENCE.map((entry) => (
            <div key={entry.title} className={styles.entry}>
              {entry.company && <p className={styles.company}>{entry.company}</p>}
              <h3 className={styles.entryTitle}>{entry.title}</h3>
              {entry.dates && <p className={styles.dates}>{entry.dates}</p>}
              <ul className={styles.bullets}>
                {entry.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className={styles.section}>
          <h2 className={`${styles.sectionTitle} ${heading.className}`}>SKILLS</h2>
          <div className={styles.skills}>
            {SKILLS.map((skill) => (
              <p key={skill.label} className={styles.skill}>
                <span className={styles.skillLabel}>{skill.label}</span> {skill.text}
              </p>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.entry}`}>
          <h2 className={`${styles.sectionTitle} ${heading.className}`}>EDUCATION</h2>
          <h3 className={styles.entryTitle}>
            BSc (Hons) Creative Computing — Bath Spa University, UK
          </h3>
          <p className={styles.dates}>2021 – 2024 · First Class Honours (72.4%) · Academic Gold Medalist</p>
        </section>
      </article>
    </div>
  );
}
