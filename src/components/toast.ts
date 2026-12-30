/** A single, polite confirmation message with an optional undo or follow-up. */
import { useSyncExternalStore } from 'react';

export interface Toast {
  key: number;
  message: string;
  action?: { label: string; run: () => void };
}

let current: Toast | null = null;
let timer: ReturnType<typeof setTimeout> | undefined;
let counter = 0;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export function showToast(message: string, action?: Toast['action']): void {
  clearTimeout(timer);
  counter += 1;
  current = { key: counter, message, action };
  emit();
  timer = setTimeout(dismissToast, action ? 6000 : 3600);
}

export function dismissToast(): void {
  clearTimeout(timer);
  current = null;
  emit();
}

export function useToast(): Toast | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => current,
    () => current,
  );
}
