/**
 * Shared-element transitions. The card that was tapped remembers its target so
 * only that picture (and the matching one on the next screen) is animated.
 */
import { useViewTransitionState } from 'react-router';

let sharedPath: string | null = null;

export function markShared(path: string): void {
  sharedPath = path;
}

export function useSharedName(path: string): string | undefined {
  const transitioning = useViewTransitionState(path);
  return transitioning && sharedPath === path ? 'shared-media' : undefined;
}
