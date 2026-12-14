import type { Metadata } from 'next';
import BeforeThatContent from '@/components/BeforeThatContent';

export const metadata: Metadata = { title: 'Before that' };

export default function BeforeThatPage() {
  return <BeforeThatContent />;
}
