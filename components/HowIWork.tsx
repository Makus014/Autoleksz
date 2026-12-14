'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import styles from './HowIWork.module.css';

const STAGES = [
  'Plan',
  'Requirements gathering',
  'Architect',
  'MVP',
  'Test',
  'UAT',
  'Production',
] as const;

const COUNT = STAGES.length;
const LAST = COUNT - 1;
const STAGE_MS = 5000;
const TOTAL_MS = STAGE_MS * COUNT; // 35000
const DONE_HOLD_MS = 3000;
const TICK_MS = 250;
const FAKE_ESTIMATE_MS = 2000; // XP nod: "About 2 minutes remaining" at the start of each run
const BLOCKS = 24;
const BLOCKS_COMPACT = 20;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';
const NARROW = '(max-width: 599.98px)';

function useMedia(query: string, server: boolean): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const mq = window.matchMedia(query);
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    },
    () => window.matchMedia(query).matches,
    () => server,
  );
}

/**
 * Elapsed ms of the current run (0 to TOTAL_MS). Measured with Date.now() deltas from the run
 * start, so a throttled background tab cannot desync it. Under reduced motion it is the complete
 * state and no interval runs. Only the layout that is actually visible (phone below 600px,
 * desktop above) runs the interval; both home layouts are mounted.
 */
function useElapsed(compact: boolean): number {
  const reduce = useMedia(REDUCED_MOTION, false);
  const narrow = useMedia(NARROW, false);
  const visible = narrow === compact;
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (reduce || !visible) return;
    let start = Date.now();
    const timer = setInterval(() => {
      let delta = Date.now() - start;
      if (delta >= TOTAL_MS + DONE_HOLD_MS) {
        start = Date.now();
        delta = 0;
      }
      setElapsed(Math.min(delta, TOTAL_MS));
    }, TICK_MS);
    return () => clearInterval(timer);
  }, [reduce, visible]);

  return reduce ? TOTAL_MS : elapsed;
}

/**
 * Stage i (0 to 6) shows the transition "From STAGES[i-1] to STAGES[i]". Stage 0 has no previous
 * stage, so it shows the first transition, Plan to Requirements gathering.
 */
function transition(i: number): { from: string; to: string } {
  const to = Math.max(i, 1);
  return { from: STAGES[to - 1], to: STAGES[to] };
}

function remainingText(elapsed: number): string {
  if (elapsed < FAKE_ESTIMATE_MS) return 'About 2 minutes remaining';
  const left = TOTAL_MS - elapsed;
  const secs = left < 10000 ? Math.ceil(left / 1000) : Math.ceil(left / 5000) * 5;
  return `About ${secs} seconds remaining`;
}

const PAPER = (
  <svg
    width="18"
    height="22"
    viewBox="0 0 9 11"
    aria-hidden="true"
    className={styles.paperSvg}
  >
    <rect x="0" y="0" width="9" height="11" fill="#1a1a1a" />
    <rect x="1" y="1" width="7" height="9" fill="#ffffff" />
    <rect x="5" y="1" width="3" height="3" fill="#c3c3c3" />
    <rect x="2" y="5" width="5" height="1" fill="#3a6fc4" />
    <rect x="2" y="7" width="4" height="1" fill="#3a6fc4" />
  </svg>
);

function Folder({ size }: { size: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={styles.folderSvg}
    >
      <rect x="1" y="2" width="6" height="1" fill="#1a1a1a" />
      <rect x="1" y="3" width="6" height="2" fill="#c9a800" />
      <rect x="1" y="5" width="14" height="9" fill="#ffe14d" />
      <rect x="2" y="6" width="12" height="1" fill="#ffffff" />
      <rect x="1" y="13" width="14" height="1" fill="#c9a800" />
      <rect x="1" y="14" width="14" height="1" fill="#1a1a1a" />
    </svg>
  );
}

function Check() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={styles.mark}>
      <rect x="2" y="2" width="12" height="12" fill="#ffffff" />
      <rect x="2" y="2" width="12" height="1" fill="#808080" />
      <rect x="2" y="2" width="1" height="12" fill="#808080" />
      <rect x="4" y="8" width="2" height="2" fill="#0b7a3a" />
      <rect x="6" y="10" width="2" height="2" fill="#0b7a3a" />
      <rect x="8" y="8" width="2" height="2" fill="#0b7a3a" />
      <rect x="10" y="6" width="2" height="2" fill="#0b7a3a" />
    </svg>
  );
}

function Box() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={styles.mark}>
      <rect x="2" y="2" width="12" height="12" fill="#ffffff" />
      <rect x="2" y="2" width="12" height="1" fill="#808080" />
      <rect x="2" y="2" width="1" height="12" fill="#808080" />
    </svg>
  );
}

/**
 * The animated "How I work" copy dialog in the Windows XP copy-dialog style: one sheet of paper
 * flies between two folders while a segmented green bar fills over 35s (7 stages, 5s each), then
 * "Copied 7 of 7" holds for 3s and the loop restarts.
 * Used by the desktop home (full) and the phone home (`compact`, stage list behind a toggle).
 * `bare` renders only the body, for a host that supplies the window chrome (the XP desktop window).
 */
export default function HowIWork({
  compact = false,
  bare = false,
  id,
}: {
  compact?: boolean;
  bare?: boolean;
  id: string;
}) {
  const elapsed = useElapsed(compact);
  const [open, setOpen] = useState(false);

  const done = elapsed >= TOTAL_MS;
  const stage = Math.min(LAST, Math.floor(elapsed / STAGE_MS));
  const blocks = compact ? BLOCKS_COMPACT : BLOCKS;
  const filled = done ? blocks : Math.floor((elapsed / TOTAL_MS) * blocks);
  const { from, to } = transition(stage);
  const showList = !compact || open;
  const listId = `${id}-stages`;

  const Root = bare ? 'div' : 'section';

  return (
    <Root
      id={id}
      aria-labelledby={bare ? undefined : `${id}-title`}
      className={bare ? undefined : compact ? `${styles.window} ${styles.compact}` : styles.window}
    >
      {bare ? null : compact ? (
        <div className={styles.titlebarCompact}>
          <h2 id={`${id}-title`} className={styles.titleHeading}>
            How I work
          </h2>
        </div>
      ) : (
        <div className={styles.titlebar}>
          <span>Copying…</span>
          <span aria-hidden="true" className={styles.controls}>
            <span className={styles.control}>×</span>
          </span>
        </div>
      )}
      <div className={styles.body}>
        {!compact && (
          <h2 id={`${id}-title`} className={styles.heading}>
            How I work
          </h2>
        )}
        <div className={styles.stack}>
          <div aria-hidden="true" className={styles.paper}>
            <span className={styles.source}>
              <Folder size={compact ? 16 : 40} />
            </span>
            <span className={`${styles.land} ${styles.target}`}>
              <Folder size={compact ? 16 : 40} />
            </span>
            <span className={styles.sheet}>
              <span className={styles.sheetIn}>{PAPER}</span>
            </span>
          </div>
          <div aria-live="polite" className={styles.status}>
            {done ? (
              <p className={styles.line}>Copied 7 of 7</p>
            ) : (
              <>
                <p className={styles.line}>{`'${to}'`}</p>
                <p className={styles.line}>{`From '${from}' to '${to}'`}</p>
              </>
            )}
          </div>
          <div aria-hidden="true" className={styles.bar}>
            {Array.from({ length: blocks }, (_, i) => (
              <span
                key={i}
                className={i < filled ? `${styles.block} ${styles.blockOn}` : styles.block}
              />
            ))}
          </div>
          <div className={styles.meta}>
            <span>{`Stage ${done ? COUNT : stage + 1} of ${COUNT}`}</span>
            <span>{done ? 'Done' : remainingText(elapsed)}</span>
          </div>
          {compact ? (
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? 'Hide stages' : 'Show all 7 stages'}
            </button>
          ) : (
            <div className={styles.cancelRow}>
              <button type="button" disabled aria-hidden="true" tabIndex={-1} className={styles.cancel}>
                Cancel
              </button>
            </div>
          )}
        </div>
        {showList && (
          <div id={listId} className={compact ? styles.listBoxCompact : styles.listBox}>
            <ol className={styles.list}>
              {STAGES.map((name, i) => {
                const current = !done && i === stage;
                const ticked = done || i < stage;
                return (
                  <li
                    key={name}
                    className={current ? `${styles.item} ${styles.itemCurrent}` : styles.item}
                  >
                    {ticked ? <Check /> : <Box />}
                    <span>{name}</span>
                  </li>
                );
              })}
            </ol>
          </div>
        )}
      </div>
    </Root>
  );
}
