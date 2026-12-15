'use client';

import { createContext, useContext, useMemo, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';
import { DEFAULT_AREA, clampWindowPos, initialLayout, isBrowserId } from '@/lib/desktop';
import type { BrowserId, PageId, Rect, Snap, WindowId } from '@/lib/desktop';

/**
 * Window state of the XP desktop. It lives above the routes (in SiteFrame) so the home desktop and
 * the site-wide taskbar share it, and so opened windows survive a trip to another route and back.
 * Explorer windows are entries in `windows` too: each has its own tabs and active tab.
 */
export type WinState = {
  id: WindowId;
  x: number;
  y: number;
  z: number;
  open: boolean;
  minimized: boolean;
  /** Half or full screen. While set, x/y/size are ignored and `restoreRect` holds the old rect. */
  snapped: Snap | null;
  restoreRect: Rect | null;
  /** True once the visitor has dragged the window; only then may it sit partly off screen. */
  moved: boolean;
  /** Explorer windows only. */
  tabs: PageId[];
  activeTab: PageId | null;
};

/** A window drag in progress. The controller in HomeDesktop follows the pointer until it is released. */
export type Drag = {
  id: WindowId;
  /** Grab point: pointer offset from the window's top-left corner, and the window width it was taken at. */
  gx: number;
  gy: number;
  gw: number;
  /** Client position of the press, for the movement threshold. */
  px: number;
  py: number;
  pointerId: number;
};

export type DesktopState = {
  windows: WinState[];
  topZ: number;
  /** Number for the next Explorer window id. */
  nextBrowser: number;
  drag: Drag | null;
  /** Snap zone previewed while dragging, or null. */
  preview: Snap | null;
  startOpen: boolean;
  /** Selected desktop icon key, or '' for none. */
  selected: string;
  /** True once the starting layout has been fitted to the measured desktop area (see `layout`). */
  laidOut: boolean;
};

export type DesktopAction =
  | { type: 'layout'; areaW: number; areaH: number }
  | { type: 'focus'; id: WindowId }
  | { type: 'minimize'; id: WindowId }
  | { type: 'toggleMax'; id: WindowId; rect: Rect }
  | { type: 'snap'; id: WindowId; snap: Snap; rect: Rect; toggle?: boolean }
  | { type: 'unsnap'; id: WindowId; x: number; y: number }
  | { type: 'close'; id: WindowId }
  | { type: 'move'; id: WindowId; x: number; y: number }
  | {
      type: 'clamp';
      areaW: number;
      areaH: number;
      sizes: Partial<Record<string, { w: number; h: number }>>;
    }
  | { type: 'taskClick'; id: WindowId }
  | { type: 'openPage'; page: PageId; into?: WindowId }
  | { type: 'selectTab'; win: WindowId; page: PageId }
  | { type: 'closeTab'; win: WindowId; page: PageId }
  | { type: 'reorderTab'; win: WindowId; page: PageId; index: number }
  | { type: 'tearOff'; from: WindowId; page: PageId; newId: BrowserId; x: number; y: number; drag?: Drag }
  | { type: 'mergeWindow'; from: WindowId; into: WindowId }
  | { type: 'dragStart'; drag: Drag }
  | { type: 'preview'; snap: Snap | null }
  | { type: 'dragEnd' }
  | { type: 'toggleStart' }
  | { type: 'closeStart' }
  | { type: 'select'; key: string };

const win = (id: WindowId, x: number, y: number, z: number): WinState => ({
  id,
  x,
  y,
  z,
  open: true,
  minimized: false,
  snapped: null,
  restoreRect: null,
  moved: false,
  tabs: [],
  activeTab: null,
});

// Positions are relative to the desktop area (below the top bar). The server renders (and the client
// hydrates) the layout for DEFAULT_AREA; the `layout` action then refits it to the real area on mount.
// System Properties is on top, so it is the active window.
const START = initialLayout(DEFAULT_AREA.w, DEFAULT_AREA.h);
const INITIAL: DesktopState = {
  windows: [
    { ...win('about', START.about.x, START.about.y, 13), minimized: START.about.minimized },
    { ...win('how', START.how.x, START.how.y, 12), minimized: START.how.minimized },
    {
      ...win('browser-1', START.browser.x, START.browser.y, 11),
      minimized: START.browser.minimized,
      tabs: ['work', 'side'],
      activeTab: 'work',
    },
  ],
  topZ: 13,
  nextBrowser: 2,
  drag: null,
  preview: null,
  startOpen: false,
  selected: '',
  laidOut: false,
};

/** The visible window with the highest z-index, or null when none is open. */
export function activeWindowId(windows: WinState[]): WindowId | null {
  let best = -1;
  let id: WindowId | null = null;
  for (const w of windows) {
    if (w.open && !w.minimized && w.z > best) {
      best = w.z;
      id = w.id;
    }
  }
  return id;
}

/** The Explorer windows, in creation order. */
export function browserWindows(windows: WinState[]): WinState[] {
  return windows.filter((w) => isBrowserId(w.id));
}

/** Id for the next Explorer window (what a tear-off will create). */
export function nextBrowserId(state: DesktopState): BrowserId {
  return `browser-${state.nextBrowser}`;
}

/** The most recently focused Explorer window (highest z, minimized ones included). */
function topBrowser(state: DesktopState): WinState | null {
  let best: WinState | null = null;
  for (const w of browserWindows(state.windows)) {
    if (w.open && (!best || w.z > best.z)) best = w;
  }
  return best;
}

function patch(state: DesktopState, id: WindowId, change: Partial<WinState>): DesktopState {
  return { ...state, windows: state.windows.map((w) => (w.id === id ? { ...w, ...change } : w)) };
}

function front(state: DesktopState, id: WindowId, change: Partial<WinState> = {}): DesktopState {
  const z = state.topZ + 1;
  return { ...patch(state, id, { z, minimized: false, open: true, ...change }), topZ: z };
}

/** Add a new Explorer window on top. */
function addBrowser(
  state: DesktopState,
  id: BrowserId,
  tabs: PageId[],
  activeTab: PageId,
  x: number,
  y: number,
  moved: boolean,
): DesktopState {
  const z = state.topZ + 1;
  const created: WinState = { ...win(id, x, y, z), tabs, activeTab, moved };
  return {
    ...state,
    windows: [...state.windows, created],
    topZ: z,
    nextBrowser: Math.max(state.nextBrowser, Number(id.slice('browser-'.length)) + 1),
  };
}

/** Explorer windows are removed when closed; the other two stay in the list, closed. */
function closeWindow(state: DesktopState, id: WindowId): DesktopState {
  if (isBrowserId(id)) return { ...state, windows: state.windows.filter((w) => w.id !== id) };
  return patch(state, id, { open: false, minimized: false, snapped: null, restoreRect: null });
}

/** Position and snap fields that put a snapped window back where it was. */
function restored(w: WinState): Partial<WinState> {
  const r = w.restoreRect;
  return r ? { snapped: null, restoreRect: null, x: r.x, y: r.y } : { snapped: null, restoreRect: null };
}

const clampTo = (v: number, max: number) => Math.min(Math.max(0, max), Math.max(0, v));

function reduce(state: DesktopState, action: DesktopAction): DesktopState {
  switch (action.type) {
    case 'layout': {
      // Once, the first time the desktop area is measured: place the starting windows for that area.
      // Nothing can have been moved yet (windows are only reachable on the home desktop).
      if (state.laidOut) return state;
      const plan = initialLayout(action.areaW, action.areaH);
      const windows = state.windows.map((w) => {
        const spot = w.id === 'about' ? plan.about : w.id === 'how' ? plan.how : w.id === 'browser-1' ? plan.browser : null;
        return spot && !w.moved && !w.snapped ? { ...w, x: spot.x, y: spot.y, minimized: spot.minimized } : w;
      });
      return { ...state, windows, laidOut: true };
    }
    case 'focus': {
      const w = state.windows.find((x) => x.id === action.id);
      if (w && w.open && !w.minimized && activeWindowId(state.windows) === action.id) {
        return state;
      }
      return front(state, action.id);
    }
    case 'minimize':
      return patch(state, action.id, { minimized: true });
    case 'toggleMax': {
      const w = state.windows.find((x) => x.id === action.id);
      if (!w) return state;
      if (w.snapped === 'max') return front(state, action.id, restored(w));
      return front(state, action.id, { snapped: 'max', restoreRect: w.restoreRect ?? action.rect });
    }
    case 'snap': {
      const w = state.windows.find((x) => x.id === action.id);
      if (!w) return state;
      if (action.toggle && w.snapped === action.snap) return front(state, action.id, restored(w));
      return front(state, action.id, { snapped: action.snap, restoreRect: w.restoreRect ?? action.rect });
    }
    case 'unsnap':
      return patch(state, action.id, { snapped: null, restoreRect: null, x: action.x, y: action.y, moved: true });
    case 'close':
      return closeWindow(state, action.id);
    case 'move': {
      const w = state.windows.find((x) => x.id === action.id);
      if (!w || (w.x === action.x && w.y === action.y && w.moved)) return state;
      return patch(state, action.id, { x: action.x, y: action.y, moved: true });
    }
    case 'clamp': {
      let changed = false;
      const windows = state.windows.map((w) => {
        const size = action.sizes[w.id];
        if (!size || w.snapped) return w;
        // A window the visitor has dragged follows the off-screen rule; one still in its starting
        // spot is kept fully inside, so a small viewport does not open with a clipped dialog.
        const p = w.moved
          ? clampWindowPos(w.x, w.y, size.w, action.areaW, action.areaH)
          : { x: clampTo(w.x, action.areaW - size.w), y: clampTo(w.y, action.areaH - size.h) };
        if (p.x === w.x && p.y === w.y) return w;
        changed = true;
        return { ...w, x: p.x, y: p.y };
      });
      return changed ? { ...state, windows } : state;
    }
    case 'taskClick': {
      const next =
        activeWindowId(state.windows) === action.id
          ? patch(state, action.id, { minimized: true })
          : front(state, action.id);
      return { ...next, startOpen: false };
    }
    case 'openPage': {
      // A page that is already open in any Explorer window is just brought forward.
      const owner = browserWindows(state.windows).find((w) => w.tabs.includes(action.page));
      if (owner) return { ...front(state, owner.id, { activeTab: action.page }), startOpen: false };
      const target =
        (action.into && state.windows.find((w) => w.id === action.into && w.open)) || topBrowser(state);
      if (target) {
        return {
          ...front(state, target.id, { tabs: [...target.tabs, action.page], activeTab: action.page }),
          startOpen: false,
        };
      }
      const offset = 24 * (state.nextBrowser % 4);
      return {
        ...addBrowser(state, nextBrowserId(state), [action.page], action.page, 330 + offset, 364 - offset, false),
        startOpen: false,
      };
    }
    case 'selectTab': {
      const w = state.windows.find((x) => x.id === action.win);
      if (!w || w.activeTab === action.page) return state;
      return patch(state, action.win, { activeTab: action.page });
    }
    case 'closeTab': {
      const w = state.windows.find((x) => x.id === action.win);
      const idx = w ? w.tabs.indexOf(action.page) : -1;
      if (!w || idx < 0) return state;
      const rest = w.tabs.filter((t) => t !== action.page);
      if (rest.length === 0) return closeWindow(state, w.id); // closing the last tab closes the window
      const activeTab = w.activeTab === action.page ? rest[Math.min(idx, rest.length - 1)] : w.activeTab;
      return patch(state, w.id, { tabs: rest, activeTab });
    }
    case 'reorderTab': {
      const w = state.windows.find((x) => x.id === action.win);
      if (!w || !w.tabs.includes(action.page)) return state;
      const rest = w.tabs.filter((t) => t !== action.page);
      const index = Math.min(Math.max(0, action.index), rest.length);
      const tabs = [...rest.slice(0, index), action.page, ...rest.slice(index)];
      return tabs.every((t, i) => t === w.tabs[i]) ? state : patch(state, w.id, { tabs });
    }
    case 'tearOff': {
      const from = state.windows.find((x) => x.id === action.from);
      if (!from || from.tabs.length < 2 || !from.tabs.includes(action.page)) return state;
      const idx = from.tabs.indexOf(action.page);
      const rest = from.tabs.filter((t) => t !== action.page);
      const activeTab = from.activeTab === action.page ? rest[Math.min(idx, rest.length - 1)] : from.activeTab;
      const next = addBrowser(
        patch(state, from.id, { tabs: rest, activeTab }),
        action.newId,
        [action.page],
        action.page,
        action.x,
        action.y,
        true,
      );
      return { ...next, drag: action.drag ?? null, preview: null, startOpen: false };
    }
    case 'mergeWindow': {
      const from = state.windows.find((x) => x.id === action.from);
      const into = state.windows.find((x) => x.id === action.into);
      if (!from || !into || from.id === into.id) return state;
      const tabs = [...into.tabs, ...from.tabs.filter((t) => !into.tabs.includes(t))];
      const merged = front(state, into.id, { tabs, activeTab: from.activeTab ?? into.activeTab });
      return { ...merged, windows: merged.windows.filter((w) => w.id !== from.id) };
    }
    case 'dragStart':
      return { ...state, drag: action.drag, preview: null };
    case 'preview':
      return state.preview === action.snap ? state : { ...state, preview: action.snap };
    case 'dragEnd':
      return state.drag || state.preview ? { ...state, drag: null, preview: null } : state;
    case 'toggleStart':
      return { ...state, startOpen: !state.startOpen };
    case 'closeStart':
      return state.startOpen ? { ...state, startOpen: false } : state;
    case 'select':
      return state.selected === action.key ? state : { ...state, selected: action.key };
  }
}

type DesktopContextValue = { state: DesktopState; dispatch: Dispatch<DesktopAction> };

const DesktopContext = createContext<DesktopContextValue | null>(null);

export function DesktopProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reduce, INITIAL);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <DesktopContext.Provider value={value}>{children}</DesktopContext.Provider>;
}

export function useDesktop(): DesktopContextValue {
  const value = useContext(DesktopContext);
  if (!value) throw new Error('useDesktop must be used inside DesktopProvider');
  return value;
}

