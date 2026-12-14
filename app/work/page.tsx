import type { Metadata } from 'next';
import WorkContent from '@/components/WorkContent';

export const metadata: Metadata = { title: 'Work' };

export default function WorkPage() {
  return <WorkContent />;
}
