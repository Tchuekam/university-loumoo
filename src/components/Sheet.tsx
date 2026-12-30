import { X } from '@phosphor-icons/react';
import { useEffect, useId, useRef, type PointerEvent, type ReactNode } from 'react';
import { IconButton } from './Button';
import styles from './Sheet.module.css';

interface SheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Pinned under the scrolling body: the sheet's primary action. */
  footer?: ReactNode;
}

/**
 * Bottom sheet on phones, centred dialog on larger screens. Built on <dialog>,
 * which provides focus trapping, Escape handling and focus restoration.
 */
export function Sheet({ open, onClose, title, children, footer }: SheetProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const drag = useRef<{ startY: number; startedAt: number } | null>(null);
  const titleId = useId();

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) node.showModal();
    else if (!open && node.open) node.close();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = 'hidden';
    return () => {
      root.style.overflow = previous;
    };
  }, [open]);

  const onPointerDown = (event: PointerEvent) => {
    if ((event.target as HTMLElement).closest('button') || window.matchMedia('(min-width: 45rem)').matches) return;
    drag.current = { startY: event.clientY, startedAt: event.timeStamp };
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: PointerEvent) => {
    if (!drag.current || !panel.current) return;
    const offset = Math.max(0, event.clientY - drag.current.startY);
    panel.current.style.transition = 'none';
    panel.current.style.transform = `translateY(${offset}px)`;
  };
  const onPointerUp = (event: PointerEvent) => {
    if (!drag.current || !panel.current) return;
    const offset = event.clientY - drag.current.startY;
    const speed = offset / Math.max(1, event.timeStamp - drag.current.startedAt);
    drag.current = null;
    panel.current.style.transition = '';
    panel.current.style.transform = '';
    if (offset > 110 || (offset > 30 && speed > 0.6)) onClose();
  };

  return (
    <dialog
      ref={dialog}
      className={styles.dialog}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={() => {
        if (open) onClose();
      }}
      onClick={(event) => {
        if (event.target === dialog.current) onClose();
      }}
    >
      <div ref={panel} className={styles.panel}>
        <div
          className={styles.header}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <span className={styles.grabber} aria-hidden />
          <h2 id={titleId} className={styles.title}>
            {title}
          </h2>
          <IconButton label="Close" tone="soft" onClick={onClose}>
            <X size={18} weight="bold" aria-hidden />
          </IconButton>
        </div>
        <div className={styles.body}>{children}</div>
        {footer && <div className={styles.footer}>{footer}</div>}
      </div>
    </dialog>
  );
}
