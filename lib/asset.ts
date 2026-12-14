/** Base path the site is served under (for example "/Autoleksz" on GitHub Pages); empty at the root. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

/** Prefix a root-relative public/ path with the base path. Next does not do this for plain string srcs. */
export function withBase(path: string): string {
  return `${BASE_PATH}${path.startsWith('/') ? path : `/${path}`}`;
}
