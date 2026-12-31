import { showToast } from './toast';

/**
 * True for builds shown inside a sandboxed frame (`VITE_SANDBOXED=true`), where the browser
 * ignores downloads and printing. The app says so instead of appearing to do nothing.
 */
export const sandboxed = import.meta.env.VITE_SANDBOXED === 'true';

export function blockedInPreview(action: 'Downloading' | 'Printing'): boolean {
  if (sandboxed) showToast(`${action} is turned off in this preview`);
  return sandboxed;
}
