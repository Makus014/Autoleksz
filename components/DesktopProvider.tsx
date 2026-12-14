'use client';

import { createContext, useContext, useMemo, useReducer } from 'react';
import type { Dispatch, ReactNode } from 'react';
import type { PageId, WindowId } from '@/lib/desktop';

/**
 * Window state of the XP desktop. It lives above the routes (in SiteFrame) so the home desktop and
 * the site-wide taskbar share it, and so opened windows survive a trip to another route and back.
 */
export type WinState = {
  id: WindowId;
  x: number;
  y: number;
  z: number;
  open: boolean;
  minimized: boolean;
  max: boolean;
};

export type DesktopState = {
  windows: WinState[];
  topZ: number;
  tabs: PageId[];
  activeTab: PageId | null;
  startOpen: boolean;
  /** Selected desktop icon key, or '' for none. */
  selected: string;
};

export type DesktopAction =
  | { type: 'focus'; id: WindowId }
  | { type: 'minimize'; id: WindowId }
  | { type: 'toggleMax'; id: WindowId }
  | { type: 'close'; id: WindowId }
  | { type: 'move'; id: WindowId; x: number; y: number }
  | {
      type: 'clamp';
      areaW: number;
      areaH: number;
      sizes: Partial<Record<WindowId, { w: number; h: number }>>;
    }
  | { type: 'taskClick'; id: WindowId }
  | { type: 'openPage'; page: PageId }
  | { type: 'selectTab'; page: PageId }
  | { type: 'closeTab'; page: PageId }
  | { type: 'toggleStart' }
  | { type: 'closeStart' }
  | { type: 'select'; key: string };

// Positions are relative to the desktop area (below the top bar), taken from the approved design.
const INITIAL: DesktopState = {
  windows: [
    { id: 'about', x: 110, y: 28, z: 11, open: true, minimized: false, max: false },
    { id: 'how', x: 800, y: 20, z: 12, open: true, minimized: false, max: false },
    { id: 'browser', x: 330, y: 364, z: 13, open: true, minimized: false, max: false },
  ],
  topZ: 13,
  tabs: ['work', 'side'],
  activeTab: 'work',
  startOpen: false,
  selected: '',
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

function patch(state: DesktopState, id: WindowId, change: Partial<WinState>): DesktopState {
  return { ...state, windows: state.windows.map((w) => (w.id === id ? { ...w, ...change } : w)) };
}

function front(state: DesktopState, id: WindowId, change: Partial<WinState> = {}): DesktopState {
  const z = state.topZ + 1;
  return { ...patch(state, id, { z, minimized: false, open: true, ...change }), topZ: z };
}

function closeBrowser(state: DesktopState): DesktopState {
  return {
    ...patch(state, 'browser', { open: false, minimized: false, max: false }),
    tabs: [],
    activeTab: null,
  };
}

const clampTo = (v: number, max: number) => Math.min(Math.max(0, max), Math.max(0, v));

function reduce(state: DesktopState, action: DesktopAction): DesktopState {
  switch (action.type) {
    case 'focus': {
      const win = state.windows.find((w) => w.id === action.id);
      if (win && win.open && !win.minimized && activeWindowId(state.windows) === action.id) {
        return state;
      }
      return front(state, action.id);
    }
    case 'minimize':
      return patch(state, action.id, { minimized: true });
    case 'toggleMax': {
      const win = state.windows.find((w) => w.id === action.id);
      return front(state, action.id, { max: !win?.max });
    }
    case 'close':
      return action.id === 'browser'
        ? closeBrowser(state)
        : patch(state, action.id, { open: false, minimized: false, max: false });
    case 'move':
      return patch(state, action.id, { x: action.x, y: action.y });
    case 'clamp': {
      let changed = false;
      const windows = state.windows.map((w) => {
        const size = action.sizes[w.id];
        if (!size || w.max) return w;
        const x = clampTo(w.x, action.areaW - size.w);
        const y = clampTo(w.y, action.areaH - size.h);
        if (x === w.x && y === w.y) return w;
        changed = true;
        return { ...w, x, y };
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
      const tabs = state.tabs.includes(action.page) ? state.tabs : [...state.tabs, action.page];
      return { ...front(state, 'browser'), tabs, activeTab: action.page, startOpen: false };
    }
    case 'selectTab':
      return { ...state, activeTab: action.page };
    case 'closeTab': {
      const idx = state.tabs.indexOf(action.page);
      if (idx < 0) return state;
      const rest = state.tabs.filter((t) => t !== action.page);
      if (rest.length === 0) return closeBrowser(state);
      const activeTab =
        state.activeTab === action.page ? rest[Math.min(idx, rest.length - 1)] : state.activeTab;
      return { ...state, tabs: rest, activeTab };
    }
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
