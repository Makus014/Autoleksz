'use client';

import Link from 'next/link';
import type { KeyboardEvent, ReactNode } from 'react';
import { PAGES } from '@/lib/desktop';
import type { PageId } from '@/lib/desktop';
import { useDesktop } from './DesktopProvider';
import { ControlGlyph, ExplorerIcon, FaviconIcon } from './PixelIcons';
import styles from './Explorer.module.css';

const PANEL_ID = 'explorer-panel';

/** Decorative back, forward and refresh buttons (14 x 14 glyph grids from the design). */
function NavGlyph({ kind }: { kind: 'back' | 'forward' | 'refresh' }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" className={styles.navGlyph}>
      {kind === 'back' && (
        <>
          <rect x="3" y="7" width="10" height="2" fill="#3d3d3d" />
          <rect x="4" y="6" width="1" height="4" fill="#3d3d3d" />
          <rect x="5" y="5" width="1" height="6" fill="#3d3d3d" />
          <rect x="6" y="4" width="1" height="8" fill="#3d3d3d" />
        </>
      )}
      {kind === 'forward' && (
        <>
          <rect x="3" y="7" width="10" height="2" fill="#3d3d3d" />
          <rect x="11" y="6" width="1" height="4" fill="#3d3d3d" />
          <rect x="10" y="5" width="1" height="6" fill="#3d3d3d" />
          <rect x="9" y="4" width="1" height="8" fill="#3d3d3d" />
        </>
      )}
      {kind === 'refresh' && (
        <>
          <rect x="5" y="3" width="6" height="2" fill="#3d3d3d" />
          <rect x="3" y="5" width="2" height="6" fill="#3d3d3d" />
          <rect x="11" y="5" width="2" height="3" fill="#3d3d3d" />
          <rect x="5" y="11" width="6" height="2" fill="#3d3d3d" />
          <rect x="9" y="2" width="4" height="1" fill="#3d3d3d" />
          <rect x="12" y="2" width="1" height="4" fill="#3d3d3d" />
        </>
      )}
    </svg>
  );
}

/**
 * Body of the "AutoLeksz Explorer" window: tabs, a decorative toolbar and address box, and the
 * scrollable page of the selected tab. `pages` holds the real page content (rendered on the server
 * by the same components the routes use).
 */
export default function Explorer({ pages }: { pages: Record<PageId, ReactNode> }) {
  const { state, dispatch } = useDesktop();
  const { tabs, activeTab } = state;
  const current = activeTab ? PAGES[activeTab] : PAGES.home;

  const onTabKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!activeTab) return;
    const idx = tabs.indexOf(activeTab);
    let next = idx;
    if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
    else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = tabs.length - 1;
    else return;
    e.preventDefault();
    const buttons = e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    buttons[next]?.focus();
    dispatch({ type: 'selectTab', page: tabs[next] });
  };

  return (
    <>
      <div role="tablist" aria-label="Open pages" className={styles.tabs} onKeyDown={onTabKeys}>
        {tabs.map((id) => {
          const page = PAGES[id];
          const selected = id === activeTab;
          return (
            <div
              key={id}
              role="presentation"
              className={selected ? `${styles.tab} ${styles.tabSelected}` : styles.tab}
            >
              <button
                type="button"
                role="tab"
                id={`explorer-tab-${id}`}
                aria-selected={selected}
                aria-controls={PANEL_ID}
                tabIndex={selected ? 0 : -1}
                className={styles.tabButton}
                onClick={() => dispatch({ type: 'selectTab', page: id })}
              >
                <FaviconIcon size={12} color={page.fav} />
                <span className={styles.tabTitle}>{page.label}</span>
              </button>
              <button
                type="button"
                className={styles.tabClose}
                aria-label={`Close ${page.label}`}
                onClick={() => dispatch({ type: 'closeTab', page: id })}
              >
                <ControlGlyph kind="close" size={8} color="#1a1a1a" />
              </button>
            </div>
          );
        })}
        <button
          type="button"
          className={styles.plus}
          aria-label="New Home tab"
          onClick={() => dispatch({ type: 'openPage', page: 'home' })}
        >
          +
        </button>
      </div>

      <div className={styles.toolbar}>
        <span aria-hidden="true" className={styles.nav}>
          <NavGlyph kind="back" />
        </span>
        <span aria-hidden="true" className={styles.nav}>
          <NavGlyph kind="forward" />
        </span>
        <span aria-hidden="true" className={styles.nav}>
          <NavGlyph kind="refresh" />
        </span>
        <div className={styles.address} role="textbox" aria-readonly="true" aria-label="Address">
          <ExplorerIcon size={14} />
          <span>{current.addr}</span>
        </div>
      </div>

      <div
        role="tabpanel"
        id={PANEL_ID}
        aria-labelledby={activeTab ? `explorer-tab-${activeTab}` : undefined}
        tabIndex={0}
        className={styles.panel}
      >
        <Link href={current.href} className={styles.full}>
          Open full page ▶
        </Link>
        {activeTab ? pages[activeTab] : null}
      </div>
    </>
  );
}
