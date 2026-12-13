import type { Metadata } from 'next';
import Window from '@/components/Window';
import styles from './page.module.css';

export const metadata: Metadata = { title: 'Tools' };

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

export default function ToolsPage() {
  return (
    <Window id="tools" title="Tools" titleAs="h1">
      <div className={styles.fieldsets}>
        {TOOLS.map((group) => (
          <fieldset key={group.legend}>
            <legend>{group.legend}</legend>
            {group.items}
          </fieldset>
        ))}
      </div>
    </Window>
  );
}
