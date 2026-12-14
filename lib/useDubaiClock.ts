import { useSyncExternalStore } from 'react';

function dubaiTime(): string {
  try {
    return new Date().toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Dubai',
    });
  } catch {
    return '';
  }
}

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 15000);
  return () => clearInterval(timer);
}

/** Dubai time as HH:MM, refreshed every 15s. Empty on the server and during hydration, so no mismatch. */
export function useDubaiClock(): string {
  return useSyncExternalStore(subscribe, dubaiTime, () => '');
}
