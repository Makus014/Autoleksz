'use client';

import styles from './ResumeContent.module.css';

/** Opens the browser's print dialog (which also offers "Save as PDF"). */
export default function ResumePrintButton() {
  return (
    <button type="button" className={styles.printButton} onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}
