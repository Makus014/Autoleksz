'use client';

import { withBase } from '@/lib/asset';
import Image from 'next/image';
import { useLayoutEffect, useRef } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';
import { OPENABLE_PAGES, PAGES } from '@/lib/desktop';
import type { OpenablePageId, PageId, WindowId } from '@/lib/desktop';
import { ABOUT, EMAIL_HREF, GITHUB_HREF, LINKEDIN_HREF, PORTRAIT_ALT } from '@/lib/home';
import { useDesktop } from './DesktopProvider';
import Explorer from './Explorer';
import HowIWork from './HowIWork';
import PageIcon from './PageIcon';
import Pet from './Pet';
import { EmailIcon, ExplorerIcon, FolderIcon, GitHubIcon, LinkedInIcon, SystemIcon } from './PixelIcons';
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
 * How I work copy dialog and the AutoLeksz Explorer). `pages` is the real content of each route.
 */
export default function HomeDesktop({ pages }: { pages: Record<OpenablePageId, ReactNode> }) {
  const { state, dispatch } = useDesktop();
  const root = useRef<HTMLDivElement>(null);

  // Keep every window inside the desktop area, now and whenever the area, a window's size or the set
  // of visible windows changes. Sizes are read from the DOM, so auto-height windows are handled.
  const visibility = state.windows.map((w) => `${w.open}${w.minimized}${w.max}`).join();
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const measure = () => {
      const areaW = el.clientWidth;
      const areaH = el.clientHeight;
      if (areaW === 0 || areaH === 0) return; // below 600px the desktop is hidden
      const sizes: Partial<Record<WindowId, { w: number; h: number }>> = {};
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

      <XpWindow
        id="browser"
        label="AutoLeksz Explorer"
        title="AutoLeksz Explorer"
        icon={<ExplorerIcon size={16} />}
        width={660}
        height={380}
        fill
      >
        <Explorer pages={content} />
      </XpWindow>
    </div>
  );
}
