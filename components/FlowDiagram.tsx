import { Fragment } from 'react';
import styles from './FlowDiagram.module.css';

type Step = { label: string; kind?: 'optional' | 'final' };

const STEPS: Step[] = [
  { label: 'First contact' },
  { label: 'Consent' },
  { label: 'Documents, one at a time' },
  { label: 'OCR + AI check' },
  { label: 'Recruiter review', kind: 'optional' },
  { label: 'References' },
  { label: 'Compliance pack PDF', kind: 'final' },
];

const ARIA_LABEL =
  'Onboardly flow: first contact, consent, documents one at a time, OCR and AI check, recruiter review only when the check is unsure, references, compliance pack PDF';

function boxClass(kind: Step['kind']) {
  if (kind === 'optional') return `${styles.box} ${styles.optional}`;
  if (kind === 'final') return `${styles.box} ${styles.final}`;
  return styles.box;
}

export default function FlowDiagram() {
  return (
    <div>
      <div role="img" aria-label={ARIA_LABEL} className={styles.flow}>
        {STEPS.map((step, i) => (
          <Fragment key={step.label}>
            {i > 0 && (
              <span aria-hidden="true" className={styles.arrow}>
                →
              </span>
            )}
            <span className={boxClass(step.kind)}>{step.label}</span>
          </Fragment>
        ))}
      </div>
      <p className={styles.note}>
        Dashed: only when the check is unsure. Those documents go to a recruiter instead of being
        rejected automatically.
      </p>
    </div>
  );
}
