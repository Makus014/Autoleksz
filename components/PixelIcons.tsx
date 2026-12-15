import type { ReactNode } from 'react';

/**
 * Pixel-art icons shared by the home page (desktop icons and phone rows). Drawn on a 16 x 16 grid,
 * copied from the approved design; `size` is the rendered width and height in CSS pixels.
 */
type IconProps = { size: number };

function Pixel({ size, children }: { size: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      aria-hidden="true"
      style={{ display: 'block', flex: 'none', shapeRendering: 'crispEdges' }}
    >
      {children}
    </svg>
  );
}

export function FolderIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="1" y="2" width="6" height="1" fill="#1a1a1a" />
      <rect x="1" y="3" width="6" height="2" fill="#c9a800" />
      <rect x="1" y="5" width="14" height="9" fill="#ffe14d" />
      <rect x="2" y="6" width="12" height="1" fill="#ffffff" />
      <rect x="1" y="13" width="14" height="1" fill="#c9a800" />
      <rect x="1" y="14" width="14" height="1" fill="#1a1a1a" />
    </Pixel>
  );
}

export function SideProjectsIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="1" y="2" width="6" height="1" fill="#1a1a1a" />
      <rect x="1" y="3" width="6" height="2" fill="#c9a800" />
      <rect x="1" y="5" width="14" height="9" fill="#ffe14d" />
      <rect x="2" y="6" width="8" height="1" fill="#ffffff" />
      <rect x="1" y="13" width="14" height="1" fill="#c9a800" />
      <rect x="10" y="7" width="4" height="1" fill="#1a1a1a" />
      <rect x="10" y="15" width="4" height="1" fill="#1a1a1a" />
      <rect x="8" y="9" width="1" height="4" fill="#1a1a1a" />
      <rect x="15" y="9" width="1" height="4" fill="#1a1a1a" />
      <rect x="9" y="8" width="6" height="7" fill="#808080" />
      <rect x="8" y="9" width="8" height="5" fill="#808080" />
      <rect x="11" y="10" width="2" height="3" fill="#c3c3c3" />
      <rect x="10" y="11" width="4" height="1" fill="#c3c3c3" />
      <rect x="9" y="8" width="2" height="1" fill="#c3c3c3" />
    </Pixel>
  );
}

export function BeforeThatIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="5" y="1" width="6" height="14" fill="#1a1a1a" />
      <rect x="3" y="2" width="10" height="12" fill="#1a1a1a" />
      <rect x="2" y="3" width="12" height="10" fill="#1a1a1a" />
      <rect x="1" y="5" width="14" height="6" fill="#1a1a1a" />
      <rect x="6" y="2" width="4" height="12" fill="#ffffff" />
      <rect x="4" y="3" width="8" height="10" fill="#ffffff" />
      <rect x="3" y="4" width="10" height="8" fill="#ffffff" />
      <rect x="2" y="6" width="12" height="4" fill="#ffffff" />
      <rect x="8" y="4" width="1" height="5" fill="#0b2a7a" />
      <rect x="8" y="8" width="3" height="1" fill="#0b2a7a" />
      <rect x="12" y="5" width="1" height="1" fill="#808080" />
      <rect x="12" y="10" width="1" height="1" fill="#808080" />
    </Pixel>
  );
}

export function ToolsIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="5" y="2" width="6" height="1" fill="#808080" />
      <rect x="5" y="3" width="1" height="3" fill="#808080" />
      <rect x="10" y="3" width="1" height="3" fill="#808080" />
      <rect x="1" y="6" width="14" height="8" fill="#3a6fc4" />
      <rect x="1" y="9" width="14" height="1" fill="#0b2a7a" />
      <rect x="7" y="8" width="2" height="3" fill="#ffe14d" />
      <rect x="1" y="13" width="14" height="1" fill="#0b2a7a" />
      <rect x="1" y="14" width="14" height="1" fill="#1a1a1a" />
      <rect x="1" y="6" width="14" height="1" fill="#c3c3c3" />
    </Pixel>
  );
}

export function ContactIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="2" y="1" width="1" height="14" fill="#1a1a1a" />
      <rect x="3" y="1" width="10" height="14" fill="#0b2a7a" />
      <rect x="13" y="2" width="2" height="12" fill="#ffffff" />
      <rect x="5" y="3" width="6" height="5" fill="#ffffff" />
      <rect x="7" y="4" width="2" height="2" fill="#3a6fc4" />
      <rect x="6" y="6" width="4" height="1" fill="#3a6fc4" />
      <rect x="5" y="10" width="6" height="1" fill="#3a6fc4" />
      <rect x="5" y="12" width="4" height="1" fill="#3a6fc4" />
      <rect x="13" y="3" width="2" height="2" fill="#ffe14d" />
      <rect x="13" y="7" width="2" height="2" fill="#ffe14d" />
      <rect x="13" y="11" width="2" height="2" fill="#ffe14d" />
    </Pixel>
  );
}

export function LinkedInIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="0" y="0" width="16" height="16" fill="#1a1a1a" />
      <rect x="1" y="1" width="14" height="14" fill="#0a66c2" />
      <rect x="3" y="4" width="2" height="2" fill="#ffffff" />
      <rect x="3" y="7" width="2" height="6" fill="#ffffff" />
      <rect x="7" y="7" width="2" height="6" fill="#ffffff" />
      <rect x="9" y="7" width="3" height="1" fill="#ffffff" />
      <rect x="11" y="8" width="2" height="5" fill="#ffffff" />
    </Pixel>
  );
}

export function GitHubIcon({ size }: IconProps) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'block',
        flex: 'none',
        lineHeight: 0,
        background: '#ffffff',
        boxShadow: '0 0 0 1px #1a1a1a',
      }}
    >
      <svg viewBox="0 0 24 24" width={size} height={size} style={{ display: 'block' }}>
        <path
          fill="#1a1a1a"
          d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
        />
      </svg>
    </span>
  );
}

export function EmailIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="1" y="3" width="14" height="10" fill="#1a1a1a" />
      <rect x="2" y="4" width="12" height="8" fill="#ffffff" />
      <rect x="3" y="5" width="1" height="1" fill="#808080" />
      <rect x="12" y="5" width="1" height="1" fill="#808080" />
      <rect x="4" y="6" width="1" height="1" fill="#808080" />
      <rect x="11" y="6" width="1" height="1" fill="#808080" />
      <rect x="5" y="7" width="1" height="1" fill="#808080" />
      <rect x="10" y="7" width="1" height="1" fill="#808080" />
      <rect x="6" y="8" width="1" height="1" fill="#808080" />
      <rect x="9" y="8" width="1" height="1" fill="#808080" />
      <rect x="7" y="9" width="1" height="1" fill="#808080" />
      <rect x="8" y="9" width="1" height="1" fill="#808080" />
      <rect x="2" y="11" width="3" height="1" fill="#c3c3c3" />
      <rect x="11" y="11" width="3" height="1" fill="#c3c3c3" />
    </Pixel>
  );
}

/** Printed page with a folded corner: the Résumé desktop icon, Start menu entry and top bar button. */
export function ResumeIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="3" y="1" width="10" height="14" fill="#1a1a1a" />
      <rect x="4" y="2" width="8" height="12" fill="#ffffff" />
      <rect x="9" y="2" width="3" height="3" fill="#c3c3c3" />
      <rect x="9" y="2" width="1" height="3" fill="#808080" />
      <rect x="9" y="4" width="3" height="1" fill="#808080" />
      <rect x="5" y="3" width="3" height="2" fill="#0b2a7a" />
      <rect x="5" y="7" width="6" height="1" fill="#3a6fc4" />
      <rect x="5" y="9" width="6" height="1" fill="#3a6fc4" />
      <rect x="5" y="11" width="4" height="1" fill="#3a6fc4" />
    </Pixel>
  );
}

/** Bare octocat mark (no background), for the top bar button. */
export function GitHubMark({ size, color = '#1a1a1a' }: { size: number; color?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" style={{ display: 'block' }}>
      <path
        fill={color}
        d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"
      />
    </svg>
  );
}

/** Small monitor: the System Properties window and its Start menu entry. */
export function SystemIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="1" y="2" width="14" height="10" fill="#1a1a1a" />
      <rect x="2" y="3" width="12" height="8" fill="#3a8be0" />
      <rect x="3" y="4" width="6" height="1" fill="#ffffff" />
      <rect x="6" y="12" width="4" height="2" fill="#808080" />
      <rect x="4" y="14" width="8" height="1" fill="#1a1a1a" />
    </Pixel>
  );
}

/** Generic globe: the AutoLeksz Explorer window. */
export function ExplorerIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="5" y="1" width="6" height="14" fill="#1a1a1a" />
      <rect x="3" y="2" width="10" height="12" fill="#1a1a1a" />
      <rect x="2" y="3" width="12" height="10" fill="#1a1a1a" />
      <rect x="1" y="5" width="14" height="6" fill="#1a1a1a" />
      <rect x="6" y="2" width="4" height="12" fill="#3a8be0" />
      <rect x="4" y="3" width="8" height="10" fill="#3a8be0" />
      <rect x="3" y="4" width="10" height="8" fill="#3a8be0" />
      <rect x="2" y="6" width="12" height="4" fill="#3a8be0" />
      <rect x="5" y="4" width="3" height="2" fill="#4fbf4f" />
      <rect x="8" y="7" width="4" height="3" fill="#4fbf4f" />
      <rect x="4" y="9" width="3" height="2" fill="#4fbf4f" />
      <rect x="7" y="2" width="1" height="2" fill="#ffffff" />
    </Pixel>
  );
}

/** Generic four-colour flag on a pole: the start button. No real OS logo. */
export function StartFlagIcon({ size }: IconProps) {
  return (
    <Pixel size={size}>
      <rect x="1" y="1" width="1" height="14" fill="#1a1a1a" />
      <rect x="3" y="2" width="5" height="5" fill="#e8452c" />
      <rect x="9" y="1" width="5" height="5" fill="#6cc04a" />
      <rect x="3" y="8" width="5" height="5" fill="#3a8be0" />
      <rect x="9" y="7" width="5" height="5" fill="#f6c22b" />
    </Pixel>
  );
}

/** Explorer tab favicon: a coloured square with a white line. */
export function FaviconIcon({ size, color }: { size: number; color: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 8 8"
      aria-hidden="true"
      style={{ display: 'block', flex: 'none', shapeRendering: 'crispEdges' }}
    >
      <rect x="0" y="0" width="8" height="8" fill="#1a1a1a" />
      <rect x="1" y="1" width="6" height="6" fill={color} />
      <rect x="2" y="2" width="4" height="1" fill="#ffffff" />
    </svg>
  );
}

/** Title-bar and tab glyphs on a 10 x 10 grid. */
export function ControlGlyph({
  kind,
  size = 10,
  color = '#ffffff',
}: {
  kind: 'minimize' | 'maximize' | 'close';
  size?: number;
  color?: string;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 10 10"
      aria-hidden="true"
      style={{ display: 'block', shapeRendering: 'crispEdges' }}
    >
      {kind === 'minimize' && <rect x="1" y="7" width="6" height="2" fill={color} />}
      {kind === 'maximize' && (
        <>
          <rect x="1" y="1" width="8" height="2" fill={color} />
          <rect x="1" y="3" width="1" height="6" fill={color} />
          <rect x="8" y="3" width="1" height="6" fill={color} />
          <rect x="1" y="8" width="8" height="1" fill={color} />
        </>
      )}
      {kind === 'close' && (
        <>
          <rect x="1" y="1" width="2" height="2" fill={color} />
          <rect x="3" y="3" width="2" height="2" fill={color} />
          <rect x="5" y="5" width="2" height="2" fill={color} />
          <rect x="7" y="7" width="2" height="2" fill={color} />
          <rect x="7" y="1" width="2" height="2" fill={color} />
          <rect x="5" y="3" width="2" height="2" fill={color} />
          <rect x="3" y="5" width="2" height="2" fill={color} />
          <rect x="1" y="7" width="2" height="2" fill={color} />
        </>
      )}
    </svg>
  );
}

/** Decorative tray icons: volume, signal and a green square. */
export function TrayIcons() {
  return (
    <>
      <Pixel size={16}>
        <rect x="2" y="6" width="3" height="4" fill="#ffffff" />
        <rect x="5" y="4" width="2" height="8" fill="#ffffff" />
        <rect x="8" y="3" width="1" height="10" fill="#c3d8f8" />
        <rect x="10" y="5" width="1" height="6" fill="#c3d8f8" />
      </Pixel>
      <Pixel size={16}>
        <rect x="2" y="11" width="2" height="3" fill="#ffffff" />
        <rect x="5" y="8" width="2" height="6" fill="#ffffff" />
        <rect x="8" y="5" width="2" height="9" fill="#ffffff" />
        <rect x="11" y="2" width="2" height="12" fill="#ffffff" />
      </Pixel>
      <Pixel size={16}>
        <rect x="4" y="4" width="8" height="8" fill="#6cc04a" />
        <rect x="5" y="5" width="6" height="2" fill="#b9f0b9" />
      </Pixel>
    </>
  );
}
