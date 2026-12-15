'use client';

import { useId, useState, type ReactNode } from 'react';
import styles from './ArchiveDisclosure.module.css';

type ArchiveDisclosureProps = {
  /** Number of archive projects, shown in the button label. */
  count: number;
  children: ReactNode;
};

/**
 * Collapsed-by-default disclosure for the archive list. The children are mounted only while it is
 * open, so nothing inside (images, autoplaying videos) loads or plays until the visitor expands it.
 */
export default function ArchiveDisclosure({ count, children }: ArchiveDisclosureProps) {
  const [open, setOpen] = useState(false);
  const regionId = useId();

  return (
    <div className={styles.wrap}>
      <button
        type="button"
        className={styles.toggle}
        aria-expanded={open}
        aria-controls={regionId}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true" className={styles.marker}>
          {open ? '−' : '+'}
        </span>
        {open ? 'Hide' : 'Show'} older projects ({count})
      </button>
      <div id={regionId}>{open ? children : null}</div>
    </div>
  );
}
