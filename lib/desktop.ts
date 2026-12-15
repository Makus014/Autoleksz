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

/* ---- Initial window layout (a pure function of the desktop area) ---- */

/** Desktop icons: Work, Side projects, Before that, Tools, Contact, Résumé, LinkedIn, GitHub, Email. */
export const DESKTOP_ICON_COUNT = OPENABLE_PAGES.length + 4;
/** Desktop icon column geometry (matches `.icons` / `.icon` in HomeDesktop.module.css). */
export const ICON_LEFT = 12;
export const ICON_TOP = 10;
export const ICON_W = 92;
export const ICON_H = 63;
export const ICON_GAP = 6;

/** Window sizes the initial layout plans with. The widths are the XpWindow widths; the About and How I work
 * heights are their content heights (auto) at that width, measured, plus a little slack. */
export const ABOUT_W = 580;
export const ABOUT_H = 600;
export const HOW_W = 400;
export const HOW_H = 500;
/** Space kept to the area's edges, and between windows, in the starting layout. */
export const LAYOUT_MARGIN = 16;
export const LAYOUT_GAP = 12;
/** Area the server renders (and the client hydrates) before the real one is measured. */
export const DEFAULT_AREA = { w: 1280, h: 702 };

export type PlacedWindow = { x: number; y: number; minimized: boolean };
export type InitialLayout = { about: PlacedWindow; how: PlacedWindow; browser: PlacedWindow };

/** How many columns the desktop icons need: they fill a column from the top, then wrap into the next. */
export function desktopIconColumns(areaH: number): number {
  const rows = Math.max(1, Math.floor((areaH - 2 * ICON_TOP + ICON_GAP) / (ICON_H + ICON_GAP)));
  return Math.ceil(DESKTOP_ICON_COUNT / rows);
}

/** Right edge of the icon columns. */
export function desktopIconsRight(areaH: number): number {
  const cols = desktopIconColumns(areaH);
  return ICON_LEFT + cols * ICON_W + (cols - 1) * ICON_GAP;
}

function overlaps(a: Rect, b: Rect, gap = 0): boolean {
  return a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;
}

/**
 * Where the three starting windows go, for a desktop area of areaW x areaH px (the space between the top
 * bar and the taskbar). System Properties is always visible, fully inside the area, and never overlapped:
 *  - System Properties: left, just right of the icon columns, near the top.
 *  - How I work: top-right, if it fits beside System Properties; otherwise it starts minimized.
 *  - Explorer: the first of these spots where it overlaps no visible window and lies inside the area:
 *    under How I work (right-aligned), left of it (bottom-aligned), top-right (How I work minimized),
 *    bottom-right, under System Properties. If none fits it starts minimized (still on the taskbar).
 * A minimized window keeps a position (top-right / bottom-right) for when it is restored.
 */
export function initialLayout(areaW: number, areaH: number): InitialLayout {
  const aw = Math.min(ABOUT_W, areaW);
  const ah = Math.min(ABOUT_H, areaH);
  const about: Rect = {
    x: Math.max(0, Math.min(desktopIconsRight(areaH) + LAYOUT_GAP, areaW - aw)),
    y: Math.max(0, Math.min(LAYOUT_MARGIN, areaH - ah)),
    w: aw,
    h: ah,
  };

  const hw = Math.min(HOW_W, areaW);
  const hh = Math.min(HOW_H, areaH);
  const how: Rect = {
    x: Math.max(0, areaW - hw - LAYOUT_MARGIN),
    y: Math.max(0, Math.min(LAYOUT_MARGIN, areaH - hh)),
    w: hw,
    h: hh,
  };
  const howShown = !overlaps(how, about, LAYOUT_GAP);

  const obstacles = howShown ? [about, how] : [about];
  const spot = (x: number, y: number): Rect => ({ x, y, w: BROWSER_W, h: BROWSER_H });
  const candidates: Rect[] = [];
  if (howShown) {
    candidates.push(spot(areaW - BROWSER_W - LAYOUT_MARGIN, how.y + how.h + LAYOUT_GAP));
    candidates.push(spot(how.x - LAYOUT_GAP - BROWSER_W, areaH - BROWSER_H - LAYOUT_MARGIN));
  }
  const bottomRight = spot(areaW - BROWSER_W - LAYOUT_MARGIN, areaH - BROWSER_H - LAYOUT_MARGIN);
  candidates.push(spot(areaW - BROWSER_W - LAYOUT_MARGIN, LAYOUT_MARGIN), bottomRight);
  candidates.push(spot(about.x, about.y + about.h + LAYOUT_GAP));
  const chosen = candidates.find(
    (c) =>
      c.x >= 0 &&
      c.y >= 0 &&
      c.x + c.w <= areaW &&
      c.y + c.h <= areaH - SNAP_EDGE &&
      !obstacles.some((o) => overlaps(c, o, LAYOUT_GAP)),
  );
  const rest = { x: Math.max(0, bottomRight.x), y: Math.max(0, bottomRight.y) };

  return {
    about: { x: about.x, y: about.y, minimized: false },
    how: { x: how.x, y: how.y, minimized: !howShown },
    browser: chosen ? { x: chosen.x, y: chosen.y, minimized: false } : { ...rest, minimized: true },
  };
}
