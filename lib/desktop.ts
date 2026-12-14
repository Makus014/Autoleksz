/** Shared definitions for the XP desktop (home page windows) and the site-wide XP taskbar. */
/** Explorer windows are created on demand (tear-off, opening a page), so their ids are numbered. */
export type BrowserId = `browser-${number}`;
export type WindowId = 'about' | 'how' | BrowserId;
/** The kind of a window, which picks its icon and its taskbar title. */
export type WindowKind = 'about' | 'how' | 'browser';
export type PageId = 'home' | 'work' | 'side' | 'before' | 'tools' | 'contact';

export type DesktopPage = {
  label: string;
  /** Text in the Explorer address box. */
  addr: string;
  /** Route of the full page. */
  href: string;
  /** Favicon colour in the tab. */
  fav: string;
};

export const PAGES: Record<PageId, DesktopPage> = {
  home: { label: 'Home', addr: 'autoleksz/home', href: '/', fav: '#6ff0c8' },
  work: { label: 'Work', addr: 'autoleksz/work', href: '/work/', fav: '#ffe14d' },
  side: { label: 'Side projects', addr: 'autoleksz/side', href: '/side-projects/', fav: '#808080' },
  before: { label: 'Before that', addr: 'autoleksz/before', href: '/before-that/', fav: '#ffffff' },
  tools: { label: 'Tools', addr: 'autoleksz/tools', href: '/tools/', fav: '#3a6fc4' },
  contact: { label: 'Contact', addr: 'autoleksz/contact', href: '/contact/', fav: '#0b2a7a' },
};

/** The pages that have a desktop icon and a Start menu entry (everything but the Home tab). */
export const OPENABLE_PAGES = ['work', 'side', 'before', 'tools', 'contact'] as const;
export type OpenablePageId = (typeof OPENABLE_PAGES)[number];

export const WINDOW_TITLES: Record<WindowKind, string> = {
  about: 'System Properties',
  how: 'How I work',
  browser: 'AutoLeksz Explorer',
};

export function isBrowserId(id: string): id is BrowserId {
  return id.startsWith('browser-');
}

export function windowKind(id: WindowId): WindowKind {
  return isBrowserId(id) ? 'browser' : id;
}

/**
 * Accessible name of an Explorer window. With several open they are numbered (in creation order) so
 * the landmarks and taskbar buttons stay distinguishable; the visible title is always the same.
 */
export function explorerName(index: number, total: number): string {
  return total > 1 ? `${WINDOW_TITLES.browser} ${index + 1}` : WINDOW_TITLES.browser;
}

/* ---- Window geometry rules (all in px, relative to the desktop area) ---- */

/** Height of a window's title bar. */
export const TITLE_BAR_H = 30;
/** How much of a window's title bar must stay on screen horizontally when it is dragged off an edge. */
export const MIN_TITLE_VISIBLE = 120;
/** The pointer is "at an edge" for snapping when it is this close to it (or beyond it). */
export const SNAP_EDGE = 8;
/** Pointer travel before a title-bar press counts as a drag. */
export const DRAG_START = 3;
/** Pointer travel before a tab press counts as a reorder gesture. */
export const REORDER_DIST = 4;
/** Pointer travel before a tab press can detach the tab into its own window. */
export const TEAR_DIST = 10;

/** Size of an Explorer window. */
export const BROWSER_W = 660;
export const BROWSER_H = 380;
/** Where a tab's top-left sits inside a fresh Explorer window (border + title bar + strip padding). */
export const TAB_OFFSET_X = 9;
export const TAB_OFFSET_Y = 34;
export const TAB_H = 28;

export type Snap = 'left' | 'right' | 'max';
export type Rect = { x: number; y: number; w: number; h: number };

/**
 * Where a dragged window may sit: it can leave the area through any edge, but at least
 * MIN_TITLE_VISIBLE px of its title bar stay visible horizontally, and the top of the title bar stays
 * between the top of the area and the taskbar, so it can always be grabbed back.
 */
export function clampWindowPos(
  x: number,
  y: number,
  w: number,
  areaW: number,
  areaH: number,
): { x: number; y: number } {
  const visible = Math.min(MIN_TITLE_VISIBLE, w);
  const minX = visible - w;
  const maxX = Math.max(minX, areaW - visible);
  const maxY = Math.max(0, areaH - TITLE_BAR_H);
  return { x: Math.min(maxX, Math.max(minX, x)), y: Math.min(maxY, Math.max(0, y)) };
}

/** Snap zone under the pointer (area-relative px), or null. The top edge wins over the sides. */
export function snapForPoint(rx: number, ry: number, areaW: number): Snap | null {
  if (ry <= SNAP_EDGE) return 'max';
  if (rx <= SNAP_EDGE) return 'left';
  if (rx >= areaW - SNAP_EDGE) return 'right';
  return null;
}

/** Page id for a route pathname, or null when the route is not one of the openable pages. */
export function pageForPath(pathname: string): OpenablePageId | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  for (const id of OPENABLE_PAGES) {
    if (PAGES[id].href.replace(/\/+$/, '') === clean) return id;
  }
  return null;
}
