'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { withBase } from '@/lib/asset';
import { OPENABLE_PAGES, PAGES, WINDOW_TITLES, explorerName, isBrowserId, pageForPath, windowKind } from '@/lib/desktop';
import type { WindowKind } from '@/lib/desktop';
import { EMAIL_HREF, GITHUB_HREF, LINKEDIN_HREF, RESUME_HREF } from '@/lib/home';
import { isActive } from '@/lib/nav';
import { useDubaiClock } from '@/lib/useDubaiClock';
import { activeWindowId, browserWindows, useDesktop } from './DesktopProvider';
import PageIcon from './PageIcon';
import {
  EmailIcon,
  ExplorerIcon,
  FolderIcon,
  GitHubIcon,
  LinkedInIcon,
  ResumeIcon,
  StartFlagIcon,
  SystemIcon,
  TrayIcons,
} from './PixelIcons';
import styles from './XpTaskbar.module.css';

const WINDOW_ICONS: Record<WindowKind, ReactNode> = {
  about: <SystemIcon size={16} />,
  how: <FolderIcon size={16} />,
  browser: <ExplorerIcon size={16} />,
};

/**
 * XP-style taskbar for every route at 600px and wider: start button and menu, quick-launch links,
 * one task button per open window (on the home desktop) or one pressed button for the current page
 * (elsewhere), and a tray with the Dubai clock. Window state comes from DesktopProvider.
 */
export default function XpTaskbar() {
  const pathname = usePathname();
  const home = isActive(pathname, '/');
  const currentPage = pageForPath(pathname);
  const onResume = isActive(pathname, RESUME_HREF);
  const { state, dispatch } = useDesktop();
  const clock = useDubaiClock();
  const menu = useRef<HTMLDivElement>(null);
  const startButton = useRef<HTMLButtonElement>(null);
  const open = state.startOpen;

  // Start menu keyboard: focus the first item when it opens, Escape closes and returns focus.
  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        dispatch({ type: 'closeStart' });
        startButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, dispatch]);

  const onMenuKeys = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]'));
    const idx = items.indexOf(document.activeElement as HTMLElement);
    const next = e.key === 'ArrowDown' ? (idx + 1) % items.length : (idx - 1 + items.length) % items.length;
    e.preventDefault();
    items[next]?.focus();
  };

  const close = () => dispatch({ type: 'closeStart' });

  // One menu row. On the home desktop it acts on the windows; elsewhere it is a link to the route.
  const row = (
    key: string,
    label: string,
    icon: ReactNode,
    act: () => void,
    href: string,
    current = false,
  ) => {
    const content = (
      <>
        <span className={styles.menuIcon}>{icon}</span>
        <span>{label}</span>
      </>
    );
    if (home) {
      return (
        <button
          key={key}
          type="button"
          role="menuitem"
          className={styles.menuItem}
          onClick={act}
        >
          {content}
        </button>
      );
    }
    return (
      <Link
        key={key}
        href={href}
        role="menuitem"
        className={styles.menuItem}
        aria-current={current ? 'page' : undefined}
        onClick={act}
      >
        {content}
      </Link>
    );
  };

  const openWindow = (id: 'about' | 'how') => () => dispatch({ type: 'focus', id });
  const active = activeWindowId(state.windows);
  const browserIds = browserWindows(state.windows)
    .filter((w) => w.open)
    .map((w) => w.id);

  return (
    <nav aria-label="Taskbar" className={styles.taskbar}>
      {open && <div aria-hidden="true" className={styles.backdrop} onClick={close} />}

      {open && (
        <div ref={menu} role="menu" aria-label="Start menu" className={styles.menu} onKeyDown={onMenuKeys}>
          <div className={styles.menuHead}>
            <Image
              src={withBase('/portrait.jpg')}
              alt=""
              width={40}
              height={50}
              sizes="40px"
              className={styles.menuPortrait}
            />
            <span>Marcus Tadili</span>
          </div>
          <div className={styles.menuCols}>
            <div className={styles.menuLeft}>
              {row('about', 'About', <SystemIcon size={24} />, () => { openWindow('about')(); close(); }, '/')}
              {OPENABLE_PAGES.map((id) =>
                row(
                  id,
                  PAGES[id].label,
                  <PageIcon page={id} size={24} />,
                  () => (home ? dispatch({ type: 'openPage', page: id }) : close()),
                  PAGES[id].href,
                  currentPage === id,
                ),
              )}
              <span aria-hidden="true" className={styles.menuSep} />
              {row('how', 'How I work', <FolderIcon size={24} />, () => { openWindow('how')(); close(); }, '/')}
            </div>
            <div className={styles.menuRight}>
              <Link
                role="menuitem"
                className={`${styles.menuItem} ${styles.menuRightItem}`}
                href={RESUME_HREF}
                aria-current={onResume ? 'page' : undefined}
                onClick={close}
              >
                <span className={styles.menuIcon}><ResumeIcon size={24} /></span>
                <span>Résumé</span>
              </Link>
              <a role="menuitem" className={`${styles.menuItem} ${styles.menuRightItem}`} href={LINKEDIN_HREF} target="_blank" rel="noopener" onClick={close}>
                <span className={styles.menuIcon}><LinkedInIcon size={24} /></span>
                <span>LinkedIn</span>
              </a>
              <a role="menuitem" className={`${styles.menuItem} ${styles.menuRightItem}`} href={GITHUB_HREF} target="_blank" rel="noopener" onClick={close}>
                <span className={styles.menuIcon}><GitHubIcon size={24} /></span>
                <span>GitHub</span>
              </a>
              <a role="menuitem" className={`${styles.menuItem} ${styles.menuRightItem}`} href={EMAIL_HREF} onClick={close}>
                <span className={styles.menuIcon}><EmailIcon size={24} /></span>
                <span>Email</span>
              </a>
            </div>
          </div>
          <div aria-hidden="true" className={styles.menuFoot} />
        </div>
      )}

      <button
        ref={startButton}
        type="button"
        className={open ? `${styles.start} ${styles.startOpen}` : styles.start}
        aria-label="start"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => dispatch({ type: 'toggleStart' })}
      >
        <StartFlagIcon size={20} />
        <span>start</span>
      </button>

      <div role="group" aria-label="Quick launch" className={styles.quick}>
        <a className={styles.quickLink} href={GITHUB_HREF} target="_blank" rel="noopener" aria-label="GitHub">
          <GitHubIcon size={16} />
        </a>
        <a className={styles.quickLink} href={LINKEDIN_HREF} target="_blank" rel="noopener" aria-label="LinkedIn">
          <LinkedInIcon size={16} />
        </a>
        <a className={styles.quickLink} href={EMAIL_HREF} aria-label="Email">
          <EmailIcon size={16} />
        </a>
      </div>

      <div role="group" aria-label={home ? 'Open windows' : 'Current page'} className={styles.tasks}>
        {home ? (
          state.windows
            .filter((w) => w.open)
            .map((w) => {
              const pressed = active === w.id;
              const kind = windowKind(w.id);
              // With several Explorer windows the buttons get numbered names; the text stays the same.
              const name =
                isBrowserId(w.id) && browserIds.length > 1
                  ? explorerName(browserIds.indexOf(w.id), browserIds.length)
                  : undefined;
              return (
                <button
                  key={w.id}
                  type="button"
                  className={pressed ? `${styles.task} ${styles.taskPressed}` : styles.task}
                  aria-pressed={pressed}
                  aria-label={name}
                  onClick={() => dispatch({ type: 'taskClick', id: w.id })}
                >
                  {WINDOW_ICONS[kind]}
                  <span className={styles.taskTitle}>{WINDOW_TITLES[kind]}</span>
                </button>
              );
            })
        ) : currentPage ? (
          <button
            type="button"
            className={`${styles.task} ${styles.taskPressed}`}
            aria-pressed="true"
            aria-current="page"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            <PageIcon page={currentPage} size={16} />
            <span className={styles.taskTitle}>{PAGES[currentPage].label}</span>
          </button>
        ) : onResume ? (
          <button
            type="button"
            className={`${styles.task} ${styles.taskPressed}`}
            aria-pressed="true"
            aria-current="page"
            onClick={() => window.scrollTo({ top: 0 })}
          >
            <ResumeIcon size={16} />
            <span className={styles.taskTitle}>Résumé</span>
          </button>
        ) : null}
      </div>

      <div role="group" aria-label="Notification area" className={styles.tray}>
        <span aria-hidden="true" className={styles.trayIcons}>
          <TrayIcons />
        </span>
        <span className={styles.clock} title="Dubai time">
          <span className={styles.srOnly}>Dubai time </span>
          {clock}
        </span>
      </div>
    </nav>
  );
}
