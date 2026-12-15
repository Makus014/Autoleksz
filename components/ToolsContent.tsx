import Window from './Window';
import { TOOL_GROUPS } from './ToolIcons';
import styles from './ToolsContent.module.css';

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/**
 * Tools as Control Panel windows ("Large icons" view), one per group, each with an "N objects"
 * status bar. The page route adds a visually hidden h1 (the windows are h2); `embedded` (the
 * Explorer tab) drops it and suffixes the window ids.
 */
export default function ToolsContent({ embedded = false }: { embedded?: boolean }) {
  const sfx = embedded ? '-tab' : '';
  return (
    <div
      id={embedded ? undefined : 'tools'}
      className={embedded ? `${styles.layout} ${styles.embedded}` : styles.layout}
    >
      {!embedded && <h1 className={styles.srOnly}>Tools</h1>}
      {TOOL_GROUPS.map((group) => {
        const count = group.items.length;
        return (
          <Window
            key={group.legend}
            id={`tools-${slug(group.legend)}${sfx}`}
            title={group.legend}
            style={{ flex: '1 1 min(420px, 100%)', minWidth: 0, display: 'flex', flexDirection: 'column' }}
          >
            <div className={styles.view}>
              <ul role="list" aria-label={group.legend} className={styles.grid}>
                {group.items.map((item, index) => (
                  <li key={item.label} className={index === 0 ? `${styles.tool} ${styles.selected}` : styles.tool}>
                    <span aria-hidden="true" className={styles.icon}>
                      {item.icon}
                    </span>
                    <span className={styles.label}>{item.label}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={styles.status}>
              {count} {count === 1 ? 'object' : 'objects'}
            </div>
          </Window>
        );
      })}
    </div>
  );
}
