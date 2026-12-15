import type { Metadata } from 'next';
import ResumeContent from '@/components/ResumeContent';

export const metadata: Metadata = {
  title: 'Résumé',
  description: 'Résumé of Marcus Alexander L. Tadili, Co-founder & CTO in Dubai.',
};

export default function ResumePage() {
  return <ResumeContent />;
}
