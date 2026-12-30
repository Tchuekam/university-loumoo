/** Sheets that can be opened from anywhere in the app. */
import { useSyncExternalStore } from 'react';

export type GlobalSheet = 'sign-in' | 'help' | 'advising' | null;

let current: GlobalSheet = null;
const listeners = new Set<() => void>();

export function openSheet(sheet: GlobalSheet): void {
  current = sheet;
  listeners.forEach((l) => l());
}

export const closeSheet = () => openSheet(null);

export function useGlobalSheet(): GlobalSheet {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => current,
    () => current,
  );
}
