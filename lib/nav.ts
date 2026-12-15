export type NavItem = {
  href: string;
  /** Full page name, used by the phone menu. */
  label: string;
  /** Shorter label on the taskbar. */
  short: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: 'About', short: 'About' },
  { href: '/work/', label: 'Work', short: 'Work' },
  { href: '/side-projects/', label: 'Side projects', short: 'Side' },
  { href: '/before-that/', label: 'Before that', short: 'Before' },
  { href: '/tools/', label: 'Tools', short: 'Tools' },
  { href: '/contact/', label: 'Contact', short: 'Contact' },
  { href: '/resume/', label: 'Résumé', short: 'Résumé' },
];

/** True when `pathname` is the page `href` points at; ignores a trailing slash. */
export function isActive(pathname: string, href: string): boolean {
  const clean = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);
  return clean(pathname) === clean(href);
}
