'use client';

import { useDubaiClock } from '@/lib/useDubaiClock';

/** Live Dubai time. The hook is empty on the server and during hydration, so a placeholder is shown first. */
export default function ContactClock({ className }: { className?: string }) {
  const time = useDubaiClock();
  return <span className={className}>{time || '--:--'}</span>;
}
