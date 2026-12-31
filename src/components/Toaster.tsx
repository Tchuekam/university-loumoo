import { useEffect, useRef } from 'react';
import { dismissToast, useToast } from './toast';
import styles from './Toaster.module.css';

/** Lives in the top layer (popover) so it shows above open sheets too. */
export function Toaster() {
  const toast = useToast();
  const region = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = region.current;
    if (!node || typeof node.showPopover !== 'function') return;
    // Re-open on every message so it moves above any dialog opened since.
    if (node.matches(':popover-open')) node.hidePopover();
    if (toast) node.showPopover();
  }, [toast]);

  return (
    <div ref={region} popover="manual" className={styles.region} role="status" aria-live="polite">
      {toast && (
        <div key={toast.key} className={styles.toast}>
          <span>{toast.message}</span>
          {toast.action && (
            <button
              type="button"
              className={styles.action}
              onClick={() => {
                toast.action?.run();
                dismissToast();
              }}
            >
              {toast.action.label}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
