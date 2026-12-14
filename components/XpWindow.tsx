'use client';

import { useRef } from 'react';
import type { PointerEvent, ReactNode } from 'react';
import type { WindowId } from '@/lib/desktop';
import { activeWindowId, useDesktop } from './DesktopProvider';
import { ControlGlyph } from './PixelIcons';
import styles from './XpWindow.module.css';

type XpWindowProps = {
  id: WindowId;
  /** Accessible name of the window (the section's aria-label). */
  label: string;
  /** Visible title in the title bar. */
  title: string;
  titleAs?: 'h2' | 'span';
  icon: ReactNode;
  width: number;
  /** Fixed height in px, or "auto" to size to the content (capped at the desktop height). */
  height: number | 'auto';
  /** Lay the body out as a column that does not scroll itself (the Explorer scrolls its own panel). */
  fill?: boolean;
  children: ReactNode;
};

type Drag = { px: number; py: number; ox: number; oy: number; maxX: number; maxY: number };

/**
 * One window on the XP desktop: title bar you can drag (pointer capture), click anywhere to bring it
 * to the front, and minimize / maximize / close buttons. Position and z-order live in DesktopProvider.
 * Positions are kept inside the desktop area: while dragging here, on resize in HomeDesktop.
 */
export default function XpWindow({
  id,
  label,
  title,
  titleAs: Title = 'h2',
  icon,
  width,
  height,
  fill = false,
  children,
}: XpWindowProps) {
  const { state, dispatch } = useDesktop();
  const drag = useRef<Drag | null>(null);
  const win = state.windows.find((w) => w.id === id);
  if (!win || !win.open) return null;

  const active = activeWindowId(state.windows) === id;
  const classes = [
    styles.win,
    active ? styles.active : styles.inactive,
    win.minimized ? styles.minimized : '',
    win.max ? styles.maximized : '',
  ]
    .filter(Boolean)
    .join(' ');

  const style = win.max
    ? { left: 0, top: 0, width: '100%', height: '100%', zIndex: win.z }
    : {
        left: win.x,
        top: win.y,
        width,
        height: height === 'auto' ? undefined : height,
        zIndex: win.z,
      };

  const onTitleDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || win.max) return;
    const el = e.currentTarget.parentElement;
    const area = el?.offsetParent;
    if (!el || !area) return;
    drag.current = {
      px: e.clientX,
      py: e.clientY,
      ox: win.x,
      oy: win.y,
      maxX: Math.max(0, area.clientWidth - el.offsetWidth),
      maxY: Math.max(0, area.clientHeight - el.offsetHeight),
    };
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Capture is a nicety; dragging still works without it.
    }
  };

  const onTitleMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const x = Math.min(d.maxX, Math.max(0, d.ox + e.clientX - d.px));
    const y = Math.min(d.maxY, Math.max(0, d.oy + e.clientY - d.py));
    if (x !== win.x || y !== win.y) dispatch({ type: 'move', id, x, y });
  };

  const onTitleUp = (e: PointerEvent<HTMLDivElement>) => {
    drag.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Already released.
    }
  };

  // Buttons in the title bar must not start a drag.
  const stop = (e: PointerEvent<HTMLButtonElement>) => e.stopPropagation();

  return (
    <section
      aria-label={label}
      data-win={id}
      className={classes}
      style={style}
      onPointerDown={() => dispatch({ type: 'focus', id })}
    >
      <div
        className={styles.title}
        onPointerDown={onTitleDown}
        onPointerMove={onTitleMove}
        onPointerUp={onTitleUp}
        onPointerCancel={onTitleUp}
      >
        <span aria-hidden="true" className={styles.icon}>
          {icon}
        </span>
        <Title className={styles.titleText}>{title}</Title>
        <span className={styles.buttons}>
          <button
            type="button"
            className={`${styles.button} ${styles.blue}`}
            aria-label="Minimize"
            onPointerDown={stop}
            onClick={() => dispatch({ type: 'minimize', id })}
          >
            <ControlGlyph kind="minimize" />
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.blue}`}
            aria-label={win.max ? 'Restore' : 'Maximize'}
            onPointerDown={stop}
            onClick={() => dispatch({ type: 'toggleMax', id })}
          >
            <ControlGlyph kind="maximize" />
          </button>
          <button
            type="button"
            className={`${styles.button} ${styles.red}`}
            aria-label="Close"
            onPointerDown={stop}
            onClick={() => dispatch({ type: 'close', id })}
          >
            <ControlGlyph kind="close" />
          </button>
        </span>
      </div>
      <div className={fill ? `${styles.body} ${styles.fill}` : styles.body}>{children}</div>
    </section>
  );
}
