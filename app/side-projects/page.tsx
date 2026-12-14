import type { Metadata } from 'next';
import SideProjectsContent from '@/components/SideProjectsContent';

export const metadata: Metadata = { title: 'Side projects' };

export default function SideProjectsPage() {
  return <SideProjectsContent />;
}
