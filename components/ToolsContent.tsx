import Window from './Window';
import styles from './ToolsContent.module.css';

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

/** Tools list. `embedded` drops the Window (the h1 title bar) for the Explorer tab. */
export default function ToolsContent({ embedded = false }: { embedded?: boolean }) {
  const groups = (
    <div className={styles.fieldsets}>
      {TOOLS.map((group) => (
        <fieldset key={group.legend}>
          <legend>{group.legend}</legend>
          {group.items}
        </fieldset>
      ))}
    </div>
  );
  if (embedded) return groups;
  return (
    <Window id="tools" title="Tools" titleAs="h1">
      {groups}
    </Window>
  );
}
