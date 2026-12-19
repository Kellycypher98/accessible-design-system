"use client";

import {
  useEffect,
  useId,
  useRef,
  type ReactNode,
  type SyntheticEvent,
} from "react";

export interface DialogProps {
  open: boolean;
  title: string;
  description?: string;
  onClose: () => void;
  children?: ReactNode;
  footer?: ReactNode;
}

/**
 * Built on the native <dialog> element with showModal(), so the browser
 * provides the focus trap, inert background, and Esc handling. On close,
 * focus returns to the element that opened the dialog.
 */
export function Dialog({
  open,
  title,
  description,
  onClose,
  children,
  footer,
}: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const descriptionId = description ? `${baseId}-description` : undefined;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      previouslyFocused.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      try {
        dialog.showModal();
      } catch {
        dialog.setAttribute("open", "");
      }
    }
    if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  function handleClose() {
    previouslyFocused.current?.focus();
    onClose();
  }

  function handleCancel(event: SyntheticEvent) {
    // Esc fires cancel then close; let the close handler restore focus.
    event.preventDefault();
    dialogRef.current?.close();
  }

  return (
    <dialog
      ref={dialogRef}
      className="ads-dialog"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      onClose={handleClose}
      onCancel={handleCancel}
    >
      <h2 className="ads-dialog__title" id={titleId}>
        {title}
      </h2>
      {description ? (
        <p className="ads-dialog__description" id={descriptionId}>
          {description}
        </p>
      ) : null}
      {children ? <div className="ads-dialog__body">{children}</div> : null}
      {footer ? <div className="ads-dialog__footer">{footer}</div> : null}
    </dialog>
  );
}
