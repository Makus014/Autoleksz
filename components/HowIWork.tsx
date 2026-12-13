'use client';

import { useEffect, useState, useSyncExternalStore } from 'react';
import styles from './HowIWork.module.css';

const STAGES = [
  'Plan',
  'Research',
  'Gather',
  'Architect',
  'Requirements',
  'MVP',
  'Test',
  'UAT',
  'Production',
] as const;

const LAST = STAGES.length - 1;
const STEP_MS = 1500;
const DONE_HOLD_MS = 2000;

const REDUCED_MOTION = '(prefers-reduced-motion: reduce)';

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/**
 * Drives the copy dialog. `step` is the index of the stage being copied from (0 to 7); 8 is the
 * done state ("Copied 9 of 9"), held for 2s before the loop restarts. Under reduced motion it is
 * the done state and no timer is started.
 */
function useStep(): number {
  const reduce = usePrefersReducedMotion();
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduce) return;
    const timer = setTimeout(
      () => setStep((s) => (s === LAST ? 0 : s + 1)),
      step === LAST ? DONE_HOLD_MS : STEP_MS,
    );
    return () => clearTimeout(timer);
  }, [reduce, step]);

  return reduce ? LAST : step;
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
 * The animated "How I work" copy dialog: paper flies between two folders while the stage text and
 * 9-block bar advance every 1.5s, then "Copied 9 of 9" holds for 2s and the loop restarts.
 * Used by the desktop home (full) and the phone home (`compact`, stage list behind a toggle).
 */
export default function HowIWork({ compact = false, id }: { compact?: boolean; id: string }) {
  const step = useStep();
  const [open, setOpen] = useState(false);

  const done = step === LAST;
  const filled = done ? STAGES.length : step + 1;
  const secondsLeft = Math.ceil((LAST - step) * 1.5);
  const status = done
    ? 'Copied 9 of 9'
    : `Copying '${STAGES[step]}' to '${STAGES[step + 1]}'…`;
  const showList = !compact || open;
  const listId = `${id}-stages`;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={compact ? `${styles.window} ${styles.compact}` : styles.window}
    >
      {compact ? (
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
            <span className={`${styles.sheet} ${styles.sheetB}`}>
              <span className={styles.sheetIn}>{PAPER}</span>
            </span>
            <span className={`${styles.sheet} ${styles.sheetC}`}>
              <span className={styles.sheetIn}>{PAPER}</span>
            </span>
          </div>
          <p aria-live="polite" className={styles.status}>
            {status}
          </p>
          <div aria-hidden="true" className={styles.bar}>
            {STAGES.map((name, i) => (
              <span
                key={name}
                className={i < filled ? `${styles.block} ${styles.blockOn}` : styles.block}
              />
            ))}
          </div>
          <div className={styles.meta}>
            <span>{`Stage ${done ? 9 : step + 1} of 9`}</span>
            <span>{done ? 'Done' : `About ${secondsLeft} seconds remaining`}</span>
          </div>
          {compact ? (
            <button
              type="button"
              className={styles.toggle}
              aria-expanded={open}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? 'Hide stages' : 'Show all 9 stages'}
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
                const current = !done && i === step + 1;
                const ticked = done || i <= step;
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
    </section>
  );
}
