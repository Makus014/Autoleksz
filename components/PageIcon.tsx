import type { PageId } from '@/lib/desktop';
import {
  BeforeThatIcon,
  ContactIcon,
  ExplorerIcon,
  FolderIcon,
  SideProjectsIcon,
  ToolsIcon,
} from './PixelIcons';

/** The pixel icon of a desktop page (the Home tab uses the Explorer globe). */
export default function PageIcon({ page, size }: { page: PageId; size: number }) {
  switch (page) {
    case 'work':
      return <FolderIcon size={size} />;
    case 'side':
      return <SideProjectsIcon size={size} />;
    case 'before':
      return <BeforeThatIcon size={size} />;
    case 'tools':
      return <ToolsIcon size={size} />;
    case 'contact':
      return <ContactIcon size={size} />;
    case 'home':
      return <ExplorerIcon size={size} />;
  }
}
