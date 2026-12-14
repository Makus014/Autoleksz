import type { Metadata } from 'next';
import ToolsContent from '@/components/ToolsContent';

export const metadata: Metadata = { title: 'Tools' };

export default function ToolsPage() {
  return <ToolsContent />;
}
