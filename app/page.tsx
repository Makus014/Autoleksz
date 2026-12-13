import { Fragment } from 'react';
import About from '@/components/About';
import Panel from '@/components/Panel';
import ProjectSection from '@/components/ProjectSection';
import Taskbar from '@/components/Taskbar';
import TimelineRow from '@/components/TimelineRow';
import Window from '@/components/Window';
import { getProjects, type ProjectSectionName } from '@/lib/projects';

const TOOLS: { legend: string; items: string }[] = [
  { legend: 'Languages', items: 'TypeScript, JavaScript, Python, Kotlin, Java, Dart' },
  { legend: 'Frameworks', items: 'Next.js, Node.js, XState, Flutter' },
  {
    legend: 'Data & infrastructure',
    items: 'Supabase (Postgres), AWS S3, Vercel, Railway, CI/CD with staged releases and rollback',
  },
  {
    legend: 'Integrations',
    items: 'Twilio, Meta WhatsApp Business, OpenAI, Mindee OCR, Stripe',
  },
  {
    legend: 'API design',
    items:
      'REST, idempotency, rate limiting, API key scoping, contract testing, generated API docs',
  },
];

const CONTACT: { label: string; text: string; href: string }[] = [
  { label: 'Email', text: 'malextadili14@gmail.com', href: 'mailto:malextadili14@gmail.com' },
  {
    label: 'LinkedIn',
    text: 'marcus-tadili-063319261',
    href: 'https://www.linkedin.com/in/marcus-tadili-063319261',
  },
  { label: 'GitHub', text: 'Makus014', href: 'https://github.com/Makus014' },
];

async function ProjectWindow({
  id,
  title,
  section,
}: {
  id: string;
  title: string;
  section: ProjectSectionName;
}) {
  const projects = await getProjects(section);
  return (
    <Window id={id} title={title}>
      <Panel>
        {projects.map((project, i) => (
          <Fragment key={project.slug}>
            {i > 0 && <hr className="rule" />}
            <ProjectSection title={project.title} meta={project.meta} stack={project.stack}>
              {project.content}
            </ProjectSection>
          </Fragment>
        ))}
      </Panel>
    </Window>
  );
}

export default function Home() {
  return (
    <div className="page">
      <main className="desktop">
        <About />

        <ProjectWindow id="work" title="Work" section="work" />
        <ProjectWindow id="side" title="Things I'm building on the side" section="side" />

        <Window id="before" title="Before that">
          <Panel variant="flush">
            <TimelineRow
              date="Nov 2025 – Feb 2026"
              role="Team Lead, Registration Staff"
              org="World Governments Summit 2026"
            >
              Led the registration team and registered and verified participants in Salesforce,
              including manual registration for over 600 participants.
            </TimelineRow>
            <TimelineRow
              date="Sep 2024 – Mar 2025"
              role="Software Developer"
              org="DSAM Tech Hub Trading LLC | Dahabshiil Electronics"
            >
              Designed and deployed a retail application end to end as its software architect: a
              Flutter app for Android and iOS and a WordPress site, connected through secure APIs.
            </TimelineRow>
            <TimelineRow
              date="Feb 2023 – Aug 2023"
              role="Android Developer"
              org="Apex Computer Solution Co. L.L.C."
            >
              Built an integrated testing environment that connects to the main Android payment
              application through explicit intents (
              <a href="https://sway.cloud.microsoft/MuXszcRinWn2pLSR?ref=Link">Chreq</a>), and
              AmountHelper, a reusable component for amount entry and currency detection.
            </TimelineRow>
            <TimelineRow
              date="2021 – 2024"
              role="BSc (Hons) Creative Computing"
              org="Bath Spa University, UK"
            >
              First Class Honours (72.4%), Academic Gold Medalist. With my team I built{' '}
              <a href="https://sway.cloud.microsoft/eEPEANjwkPh9U95Q?ref=Link">Bath Man</a>, a robot
              powered by OpenAI on Arduino and ESP32.
            </TimelineRow>
          </Panel>
        </Window>

        <div className="pair">
          <Window id="tools" title="Tools" className="tools">
            <div className="fieldsets">
              {TOOLS.map((group) => (
                <fieldset key={group.legend}>
                  <legend>{group.legend}</legend>
                  {group.items}
                </fieldset>
              ))}
            </div>
          </Window>

          <Window id="contact" title="Contact" className="contact">
            <div className="fields">
              {CONTACT.map((field) => (
                <div key={field.label} className="field">
                  <span>{field.label}:</span>
                  <span>
                    <a href={field.href}>{field.text}</a>
                  </span>
                </div>
              ))}
            </div>
          </Window>
        </div>
      </main>

      <Taskbar />
    </div>
  );
}
