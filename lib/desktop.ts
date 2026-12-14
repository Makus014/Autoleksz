/** Shared definitions for the XP desktop (home page windows) and the site-wide XP taskbar. */
export type WindowId = 'about' | 'how' | 'browser';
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

export const WINDOW_TITLES: Record<WindowId, string> = {
  about: 'System Properties',
  how: 'How I work',
  browser: 'AutoLeksz Explorer',
};

/** Page id for a route pathname, or null when the route is not one of the openable pages. */
export function pageForPath(pathname: string): OpenablePageId | null {
  const clean = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  for (const id of OPENABLE_PAGES) {
    if (PAGES[id].href.replace(/\/+$/, '') === clean) return id;
  }
  return null;
}
