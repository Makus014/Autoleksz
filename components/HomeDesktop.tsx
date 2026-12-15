'use client';

import { withBase } from '@/lib/asset';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import {
  BROWSER_H,
  BROWSER_W,
  DRAG_START,
  OPENABLE_PAGES,
  PAGES,
  clampWindowPos,
  explorerName,
  isBrowserId,
  snapForPoint,
} from '@/lib/desktop';
import type { OpenablePageId, PageId, Snap, WindowId } from '@/lib/desktop';
import { ABOUT, EMAIL_HREF, GITHUB_HREF, LINKEDIN_HREF, PORTRAIT_ALT, RESUME_HREF } from '@/lib/home';
import { browserWindows, useDesktop } from './DesktopProvider';
import Explorer from './Explorer';
import HowIWork from './HowIWork';
import PageIcon from './PageIcon';
import Pet from './Pet';
import { EmailIcon, ExplorerIcon, FolderIcon, GitHubIcon, LinkedInIcon, ResumeIcon, SystemIcon } from './PixelIcons';
import XpWindow from './XpWindow';
import styles from './HomeDesktop.module.css';

const LINK_ICONS: { key: string; label: string; href: string; icon: ReactNode; external: boolean }[] = [
  { key: 'linkedin', label: 'LinkedIn', href: LINKEDIN_HREF, icon: <LinkedInIcon size={32} />, external: true },
  { key: 'github', label: 'GitHub', href: GITHUB_HREF, icon: <GitHubIcon size={32} />, external: true },
  { key: 'email', label: 'Email', href: EMAIL_HREF, icon: <EmailIcon size={32} />, external: false },
];

/** Short card shown in the Home tab. Copy is the About window's. */
function HomeTab() {
  return (
    <div className={styles.homeTab}>
      <h3 className={styles.homeName}>Marcus Tadili</h3>
      <p className={styles.line}>Co-founder &amp; CTO</p>
      <p className={styles.line}>Dubai, UAE</p>
    </div>
  );
}

/**
 * Home page at 600px and wider: the XP desktop. It fills the space between the top bar and the
 * taskbar: icons on the left, the roaming dog, and three draggable windows (System Properties, the
 * How I work copy dialog and the AutoLeksz Explorer), laid out for the area by `initialLayout`.
 * `pages` is the real content of each route.
 */
export default function HomeDesktop({ pages }: { pages: Record<OpenablePageId, ReactNode> }) {
  const { state, dispatch } = useDesktop();
  const root = useRef<HTMLDivElement>(null);

  // Fit the starting layout to the real desktop area (once), then keep every window inside the area, now
  // and whenever the area, a window's size or the set of visible windows changes. Sizes are read from
  // the DOM, so auto-height windows are handled.
  const visibility = state.windows.map((w) => `${w.id}${w.open}${w.minimized}${w.snapped}`).join();
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const areaW = el.clientWidth;
      const areaH = el.clientHeight;
      if (areaW === 0 || areaH === 0) return; // below 600px the desktop is hidden
      dispatch({ type: 'layout', areaW, areaH }); // no-op after the first time
      const sizes: Partial<Record<string, { w: number; h: number }>> = {};
      el.querySelectorAll<HTMLElement>('[data-win]').forEach((win) => {
        if (win.offsetWidth > 0) {
          sizes[win.dataset.win as WindowId] = { w: win.offsetWidth, h: win.offsetHeight };
        }
      });
      dispatch({ type: 'clamp', areaW, areaH, sizes });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    el.querySelectorAll('[data-win]').forEach((win) => observer.observe(win));
    return () => observer.disconnect();
  }, [dispatch, visibility]);

  // Window drag controller. A press on a title bar (or a tab torn off its strip) sets state.drag; from
  // then on this follows the pointer on the document until it is released: it applies the position
  // rule, restores a snapped window under the cursor, shows the snap preview, and on release snaps the
  // window or merges an Explorer window into another one's tab strip.
  const stateRef = useRef(state);
  useLayoutEffect(() => {
    stateRef.current = state;
  });
  const drag = state.drag;
  useEffect(() => {
    const area = root.current;
    if (!drag || !area) return;
    const d = drag;
    let moved = false;
    let restoreSent = false;
    let gx = d.gx;
    const gy = d.gy;
    let knownW = 0; // width the window will have once restored, until the DOM catches up
    let last: { x: number; y: number } | null = null;
    let snap: Snap | null = null;
    let dropStrip: HTMLElement | null = null;

    const winEl = () => area.querySelector<HTMLElement>(`[data-win="${d.id}"]`);
    const current = () => stateRef.current.windows.find((w) => w.id === d.id);
    const setDrop = (strip: HTMLElement | null) => {
      if (strip === dropStrip) return;
      dropStrip?.removeAttribute('data-drop');
      strip?.setAttribute('data-drop', 'true');
      dropStrip = strip;
    };

    // The other Explorer window whose tab strip is under the pointer (topmost window wins).
    const mergeTarget = (e: PointerEvent): { id: WindowId; strip: HTMLElement } | null => {
      if (!isBrowserId(d.id)) return null;
      for (const hit of document.elementsFromPoint(e.clientX, e.clientY)) {
        const host = hit.closest<HTMLElement>('[data-win]');
        if (!host || host.dataset.win === d.id) continue;
        const strip = host.querySelector<HTMLElement>('[role="tablist"]');
        if (!isBrowserId(host.dataset.win ?? '') || !strip) return null;
        const r = strip.getBoundingClientRect();
        const inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
        return inside ? { id: host.dataset.win as WindowId, strip } : null;
      }
      return null;
    };

    const off = () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerup', onUp);
      document.removeEventListener('pointercancel', onCancel);
      setDrop(null);
    };

    const finish = (e: PointerEvent | null) => {
      off();
      const cur = current();
      const el = winEl();
      if (e && moved && cur && el) {
        if (snap) {
          const stale = cur.snapped && restoreSent; // still showing the old snapped size
          dispatch({
            type: 'snap',
            id: d.id,
            snap,
            rect: {
              x: last?.x ?? cur.x,
              y: last?.y ?? cur.y,
              w: stale ? knownW : el.offsetWidth,
              h: el.offsetHeight,
            },
          });
        } else {
          const target = mergeTarget(e);
          if (target) dispatch({ type: 'mergeWindow', from: d.id, into: target.id });
        }
      }
      dispatch({ type: 'dragEnd' });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerId !== d.pointerId) return;
      if (e.pointerType === 'mouse' && e.buttons === 0) {
        finish(e); // the release happened where we could not see it
        return;
      }
      const cur = current();
      if (!cur) {
        finish(null);
        return;
      }
      if (!moved) {
        if (Math.hypot(e.clientX - d.px, e.clientY - d.py) < DRAG_START) return;
        moved = true;
      }
      const a = area.getBoundingClientRect();
      const rx = e.clientX - a.left;
      const ry = e.clientY - a.top;

      // Dragging a snapped window restores its old size, keeping the grab point proportionally
      // under the cursor.
      if (cur.snapped && !restoreSent) {
        restoreSent = true;
        knownW = cur.restoreRect?.w ?? winEl()?.offsetWidth ?? 0;
        gx = d.gw > 0 ? Math.round((d.gx / d.gw) * knownW) : d.gx;
        const p = clampWindowPos(rx - gx, ry - gy, knownW, a.width, a.height);
        last = p;
        dispatch({ type: 'unsnap', id: d.id, x: p.x, y: p.y });
      } else {
        const w = cur.snapped ? knownW : (winEl()?.offsetWidth ?? 0);
        const p = clampWindowPos(rx - gx, ry - gy, w, a.width, a.height);
        last = p;
        dispatch({ type: 'move', id: d.id, x: p.x, y: p.y });
      }

      const next = snapForPoint(rx, ry, a.width);
      if (next !== snap) {
        snap = next;
        dispatch({ type: 'preview', snap });
      }
      setDrop(next ? null : (mergeTarget(e)?.strip ?? null));
    };
    const onUp = (e: PointerEvent) => {
      if (e.pointerId === d.pointerId) finish(e);
    };
    const onCancel = (e: PointerEvent) => {
      if (e.pointerId === d.pointerId) finish(null);
    };

    document.addEventListener('pointermove', onMove);
    document.addEventListener('pointerup', onUp);
    document.addEventListener('pointercancel', onCancel);
    return off;
  }, [drag, dispatch]);

  const dragged = drag && state.preview ? state.windows.find((w) => w.id === drag.id) : undefined;
  const browsers = browserWindows(state.windows).filter((w) => w.open);

  const content: Record<PageId, ReactNode> = { home: <HomeTab />, ...pages };

  const openPage = (id: OpenablePageId) => dispatch({ type: 'openPage', page: id });
  const onIconKey = (e: KeyboardEvent<HTMLButtonElement>, id: OpenablePageId) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      openPage(id);
    }
  };
  const labelClass = (key: string) =>
    state.selected === key ? `${styles.iconLabel} ${styles.iconLabelSelected}` : styles.iconLabel;
  const glyphClass = (key: string) =>
    state.selected === key ? `${styles.iconGlyph} ${styles.iconGlyphSelected}` : styles.iconGlyph;

  return (
    <div ref={root} className={styles.root}>
      <div
        aria-hidden="true"
        className={styles.backdrop}
        onPointerDown={() => dispatch({ type: 'select', key: '' })}
      />

      <Pet contained />

      {dragged && state.preview && (
        <div
          aria-hidden="true"
          className={`${styles.snapPreview} ${styles[`snap_${state.preview}`]}`}
          style={{ zIndex: dragged.z }}
        />
      )}

      <nav aria-label="Desktop" className={styles.icons}>
        {OPENABLE_PAGES.map((id) => (
          <button
            key={id}
            type="button"
            className={styles.icon}
            aria-label={`${PAGES[id].label}, press Enter to open`}
            onClick={() => dispatch({ type: 'select', key: id })}
            onDoubleClick={() => openPage(id)}
            onKeyDown={(e) => onIconKey(e, id)}
          >
            <span className={glyphClass(id)}>
              <PageIcon page={id} size={32} />
            </span>
            <span className={labelClass(id)}>{PAGES[id].label}</span>
          </button>
        ))}
        <Link href={RESUME_HREF} className={styles.icon} onClick={() => dispatch({ type: 'select', key: 'resume' })}>
          <span className={glyphClass('resume')}>
            <ResumeIcon size={32} />
          </span>
          <span className={labelClass('resume')}>Résumé</span>
        </Link>
        {LINK_ICONS.map(({ key, label, href, icon, external }) => (
          <a
            key={key}
            href={href}
            className={styles.icon}
            {...(external ? { target: '_blank', rel: 'noopener' } : {})}
            onClick={() => dispatch({ type: 'select', key })}
          >
            <span className={glyphClass(key)}>{icon}</span>
            <span className={labelClass(key)}>{label}</span>
          </a>
        ))}
      </nav>

      <XpWindow
        id="about"
        label="System Properties – Marcus Tadili"
        title="System Properties – Marcus Tadili"
        icon={<SystemIcon size={16} />}
        width={580}
        height="auto"
      >
        <div className={styles.aboutBody}>
          <div aria-hidden="true" className={styles.tabs}>
            <span className={styles.tab}>General</span>
          </div>
          <div className={styles.panel}>
            <div className={styles.photo}>
              <Image
                src={withBase('/portrait.jpg')}
                alt={PORTRAIT_ALT}
                width={1066}
                height={1599}
                sizes="200px"
                priority
                className={styles.image}
              />
            </div>
            <div className={styles.text}>
              <div>
                <p className={styles.registered}>Registered to:</p>
                <div className={styles.owner}>
                  <h1 className={styles.name}>Marcus Tadili</h1>
                  <p className={styles.line}>Co-founder &amp; CTO</p>
                  <p className={styles.line}>Dubai, UAE</p>
                </div>
              </div>
              <div aria-hidden="true" className={styles.rule} />
              <p className={styles.line}>{ABOUT}</p>
              <div className={styles.education}>
                <p className={styles.line}>BSc (Hons) Creative Computing, Bath Spa University</p>
                <p className={styles.line}>First Class Honours · Academic Gold Medalist</p>
              </div>
            </div>
          </div>
        </div>
      </XpWindow>

      <XpWindow
        id="how"
        label="How I work"
        title="Copying…"
        titleAs="span"
        icon={<FolderIcon size={16} />}
        width={400}
        height="auto"
      >
        <HowIWork bare id="how" />
      </XpWindow>

      {browsers.map((w, i) => (
        <XpWindow
          key={w.id}
          id={w.id}
          label={explorerName(i, browsers.length)}
          title="AutoLeksz Explorer"
          icon={<ExplorerIcon size={16} />}
          width={BROWSER_W}
          height={BROWSER_H}
          fill
        >
          <Explorer winId={w.id} pages={content} />
        </XpWindow>
      ))}
    </div>
  );
}
