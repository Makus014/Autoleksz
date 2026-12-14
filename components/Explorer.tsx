'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent, PointerEvent, ReactNode } from 'react';
import {
  BROWSER_W,
  PAGES,
  REORDER_DIST,
  TAB_H,
  TAB_OFFSET_X,
  TAB_OFFSET_Y,
  TEAR_DIST,
  clampWindowPos,
} from '@/lib/desktop';
import type { PageId, WindowId } from '@/lib/desktop';
import { nextBrowserId, useDesktop } from './DesktopProvider';
import { ControlGlyph, ExplorerIcon, FaviconIcon } from './PixelIcons';
import styles from './Explorer.module.css';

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
 * Body of one "AutoLeksz Explorer" window: tabs, a decorative toolbar and address box, and the
 * scrollable page of the selected tab. `pages` holds the real page content (rendered on the server
 * by the same components the routes use). Each Explorer window has its own tabs and active tab
 * (DesktopProvider), found by `winId`.
 *
 * Tab gestures: a short click selects, dragging sideways reorders, and dragging more than TEAR_DIST
 * px mostly vertically (or out of the strip) detaches the tab into a new window that carries on as a
 * window drag (see the controller in HomeDesktop). Shift+Enter on a focused tab does the same
 * detaching from the keyboard.
 */
export default function Explorer({ winId, pages }: { winId: WindowId; pages: Record<PageId, ReactNode> }) {
  const { state, dispatch } = useDesktop();
  const win = state.windows.find((w) => w.id === winId);
  const tabs = win?.tabs ?? [];
  const activeTab = win?.activeTab ?? null;
  const current = activeTab ? PAGES[activeTab] : PAGES.home;
  const panelId = `${winId}-panel`;
  const tabId = (page: PageId) => `${winId}-tab-${page}`;

  const stateRef = useRef(state);
  useLayoutEffect(() => {
    stateRef.current = state;
  });
  const suppressClick = useRef(false);
  const stopGesture = useRef<(() => void) | null>(null);
  useEffect(() => () => stopGesture.current?.(), []);

  const onTabDown = (e: PointerEvent<HTMLButtonElement>, page: PageId) => {
    if (e.button !== 0) return;
    suppressClick.current = false;
    stopGesture.current?.();
    const tabEl = e.currentTarget.parentElement;
    const strip = tabEl?.parentElement;
    const host = strip?.closest<HTMLElement>('[data-win]');
    const area = host?.parentElement;
    if (!tabEl || !strip || !host || !area) return;
    const tabBox = tabEl.getBoundingClientRect();
    const grabX = e.clientX - tabBox.left;
    const grabY = Math.min(Math.max(e.clientY - tabBox.top, 0), TAB_H);
    const { clientX: sx, clientY: sy, pointerId } = e;
    let started = false;

    const off = () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onUp);
      stopGesture.current = null;
    };

    const onMove = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId !== pointerId) return;
      const dx = ev.clientX - sx;
      const dy = ev.clientY - sy;
      const dist = Math.hypot(dx, dy);
      if (!started) {
        if (dist < REORDER_DIST) return;
        started = true;
        suppressClick.current = true;
        dispatch({ type: 'selectTab', win: winId, page });
        // Keep the pointer events coming to a node that outlives the tab (the tab is removed on tear-off).
        try {
          strip.setPointerCapture(pointerId);
        } catch {
          // Capture is a nicety; the document listeners still work.
        }
      }

      const box = strip.getBoundingClientRect();
      const outside =
        ev.clientX < box.left || ev.clientX > box.right || ev.clientY < box.top || ev.clientY > box.bottom;
      if (dist > TEAR_DIST && (Math.abs(dy) > Math.abs(dx) || outside)) {
        off();
        const areaBox = area.getBoundingClientRect();
        const src = stateRef.current.windows.find((w) => w.id === winId);
        if (!src) return;
        if (src.tabs.length > 1) {
          // Detach: a new window with only this tab, its tab strip under the pointer.
          const newId = nextBrowserId(stateRef.current);
          const gx = TAB_OFFSET_X + grabX;
          const gy = TAB_OFFSET_Y + grabY;
          const p = clampWindowPos(
            ev.clientX - areaBox.left - gx,
            ev.clientY - areaBox.top - gy,
            BROWSER_W,
            areaBox.width,
            areaBox.height,
          );
          dispatch({
            type: 'tearOff',
            from: winId,
            page,
            newId,
            x: p.x,
            y: p.y,
            drag: { id: newId, gx, gy, gw: 0, px: ev.clientX, py: ev.clientY, pointerId },
          });
        } else {
          // A lone tab already is a window: carry on dragging that window.
          const hostBox = host.getBoundingClientRect();
          dispatch({
            type: 'dragStart',
            drag: {
              id: winId,
              gx: ev.clientX - hostBox.left,
              gy: ev.clientY - hostBox.top,
              gw: hostBox.width,
              px: ev.clientX,
              py: ev.clientY,
              pointerId,
            },
          });
        }
        return;
      }

      // Reorder: the tab goes where the pointer is among the other tabs.
      const others = Array.from(strip.querySelectorAll<HTMLElement>('[data-tab]')).filter(
        (t) => t.dataset.tab !== page,
      );
      const index = others.filter((t) => {
        const r = t.getBoundingClientRect();
        return ev.clientX > r.left + r.width / 2;
      }).length;
      const now = stateRef.current.windows.find((w) => w.id === winId);
      if (now && now.tabs.indexOf(page) !== index) {
        dispatch({ type: 'reorderTab', win: winId, page, index });
      }
    };
    const onUp = (ev: globalThis.PointerEvent) => {
      if (ev.pointerId === pointerId) off();
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onUp);
    stopGesture.current = off;
  };

  const onTabKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' && e.shiftKey) {
      // Move the focused tab to a new window, then focus it there.
      const target = e.target as HTMLElement;
      const page =
        target.getAttribute('role') === 'tab'
          ? (target.closest<HTMLElement>('[data-tab]')?.dataset.tab as PageId | undefined)
          : undefined;
      const host = e.currentTarget.closest<HTMLElement>('[data-win]');
      const src = stateRef.current.windows.find((w) => w.id === winId);
      const areaBox = host?.parentElement?.getBoundingClientRect();
      if (!page || !src || !areaBox || src.tabs.length < 2) return;
      e.preventDefault();
      const newId = nextBrowserId(stateRef.current);
      const p = clampWindowPos(src.x + 32, src.y + 32, BROWSER_W, areaBox.width, areaBox.height);
      dispatch({ type: 'tearOff', from: winId, page, newId, x: p.x, y: p.y });
      window.setTimeout(() => {
        document
          .querySelector<HTMLElement>(`[data-win="${newId}"] [role="tab"][aria-selected="true"]`)
          ?.focus();
      }, 0);
      return;
    }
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
    dispatch({ type: 'selectTab', win: winId, page: tabs[next] });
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
              data-tab={id}
              className={selected ? `${styles.tab} ${styles.tabSelected}` : styles.tab}
            >
              <button
                type="button"
                role="tab"
                id={tabId(id)}
                aria-selected={selected}
                aria-controls={panelId}
                aria-keyshortcuts={tabs.length > 1 ? 'Shift+Enter' : undefined}
                tabIndex={selected ? 0 : -1}
                className={styles.tabButton}
                onPointerDown={(e) => onTabDown(e, id)}
                onClick={() => {
                  if (suppressClick.current) {
                    suppressClick.current = false;
                    return;
                  }
                  dispatch({ type: 'selectTab', win: winId, page: id });
                }}
              >
                <FaviconIcon size={12} color={page.fav} />
                <span className={styles.tabTitle}>{page.label}</span>
              </button>
              <button
                type="button"
                className={styles.tabClose}
                aria-label={`Close ${page.label}`}
                onClick={() => dispatch({ type: 'closeTab', win: winId, page: id })}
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
          onClick={() => dispatch({ type: 'openPage', page: 'home', into: winId })}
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
        id={panelId}
        aria-labelledby={activeTab ? tabId(activeTab) : undefined}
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
