'use client';

import { useRef } from 'react';
import type { MouseEvent, PointerEvent, ReactNode } from 'react';
import type { Rect, Snap, WindowId } from '@/lib/desktop';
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

/** Half-filled window glyph for the keyboard snap buttons. */
function SnapGlyph({ side }: { side: 'left' | 'right' }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" shapeRendering="crispEdges">
      <rect x="1.5" y="1.5" width="9" height="9" fill="none" stroke="#ffffff" />
      <rect x={side === 'left' ? 2 : 6} y="2" width="4" height="8" fill="#ffffff" />
    </svg>
  );
}

/**
 * One window on the XP desktop: title bar you can drag, click anywhere to bring it to the front, and
 * minimize / maximize / close buttons. Position, snap state and z-order live in DesktopProvider.
 * Pressing the title bar only starts a drag (`dragStart`); the drag itself (position rule, snap
 * zones, restore from snapped, merge) is followed by the controller in HomeDesktop.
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
  const ref = useRef<HTMLElement>(null);
  const win = state.windows.find((w) => w.id === id);
  if (!win || !win.open) return null;

  const active = activeWindowId(state.windows) === id;
  const classes = [
    styles.win,
    active ? styles.active : styles.inactive,
    win.minimized ? styles.minimized : '',
    win.snapped ? styles.maximized : '',
  ]
    .filter(Boolean)
    .join(' ');

  const style =
    win.snapped === 'max'
      ? { left: 0, top: 0, width: '100%', height: '100%', zIndex: win.z }
      : win.snapped
        ? { left: win.snapped === 'left' ? 0 : '50%', top: 0, width: '50%', height: '100%', zIndex: win.z }
        : {
            left: win.x,
            top: win.y,
            width,
            height: height === 'auto' ? undefined : height,
            zIndex: win.z,
          };

  /** The window's current unsnapped rect, kept as `restoreRect` when it snaps. */
  const rect = (): Rect => ({
    x: win.x,
    y: win.y,
    w: ref.current?.offsetWidth ?? width,
    h: ref.current?.offsetHeight ?? (height === 'auto' ? 0 : height),
  });

  const onTitleDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const box = ref.current?.getBoundingClientRect();
    if (!box) return;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Capture is a nicety; dragging still works without it.
    }
    dispatch({
      type: 'dragStart',
      drag: {
        id,
        gx: e.clientX - box.left,
        gy: e.clientY - box.top,
        gw: box.width,
        px: e.clientX,
        py: e.clientY,
        pointerId: e.pointerId,
      },
    });
  };

  const toggleMax = () => dispatch({ type: 'toggleMax', id, rect: rect() });
  const snapTo = (snap: Snap) => dispatch({ type: 'snap', id, snap, rect: rect(), toggle: true });

  // Double-click on the bare title bar toggles maximize; the buttons keep their own behaviour.
  const onTitleDouble = (e: MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    toggleMax();
  };

  // Buttons in the title bar must not start a drag.
  const stop = (e: PointerEvent<HTMLButtonElement>) => e.stopPropagation();

  return (
    <section
      ref={ref}
      aria-label={label}
      data-win={id}
      className={classes}
      style={style}
      onPointerDown={() => dispatch({ type: 'focus', id })}
    >
      <div className={styles.title} onPointerDown={onTitleDown} onDoubleClick={onTitleDouble}>
        <span aria-hidden="true" className={styles.icon}>
          {icon}
        </span>
        <Title className={styles.titleText}>{title}</Title>
        <span className={styles.snapKeys}>
          <button
            type="button"
            className={`${styles.snapKey} ${styles.blue}`}
            aria-label="Snap left"
            onPointerDown={stop}
            onClick={() => snapTo('left')}
          >
            <SnapGlyph side="left" />
          </button>
          <button
            type="button"
            className={`${styles.snapKey} ${styles.blue}`}
            aria-label="Snap right"
            onPointerDown={stop}
            onClick={() => snapTo('right')}
          >
            <SnapGlyph side="right" />
          </button>
        </span>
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
            aria-label={win.snapped === 'max' ? 'Restore' : 'Maximize'}
            onPointerDown={stop}
            onClick={toggleMax}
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
