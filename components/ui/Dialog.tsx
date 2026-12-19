"use client";

import { useCallback, useEffect, useRef } from "react";

type LenisLike = { stop: () => void; start: () => void };
declare global {
  interface Window {
    __lenis?: LenisLike;
  }
}

let locks = 0;
function lockScroll() {
  if (locks++ > 0) return;
  const html = document.documentElement;
  const gap = window.innerWidth - html.clientWidth;
  html.style.overflow = "hidden";
  if (gap > 0) document.body.style.paddingRight = `${gap}px`;
  window.__lenis?.stop();
}
function unlockScroll() {
  if (--locks > 0) return;
  locks = 0;
  document.documentElement.style.overflow = "";
  document.body.style.paddingRight = "";
  window.__lenis?.start();
}

type DialogProps = {
  /** Called once the dialog has fully closed (after the exit transition). */
  onClosed: () => void;
  labelledBy: string;
  describedBy?: string;
  /** Classes for the centering wrapper (controls alignment per breakpoint). */
  wrapperClassName?: string;
  panelClassName?: string;
  children: (requestClose: () => void) => React.ReactNode;
};

/**
 * Accessible modal built on the native <dialog>: showModal() makes the page inert and
 * keeps Tab inside; we add ESC/outside-click closing with an exit transition, background
 * scroll lock (Lenis included) and focus restoration to the element that opened it.
 */
export default function Dialog({ onClosed, labelledBy, describedBy, wrapperClassName = "", panelClassName = "", children }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const closing = useRef(false);

  const requestClose = useCallback(() => {
    const dialog = ref.current;
    if (!dialog || closing.current) return;
    closing.current = true;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    dialog.setAttribute("data-closing", "");
    window.setTimeout(() => dialog.close(), reduce ? 0 : 180);
  }, []);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const active = document.activeElement;
    if (active instanceof HTMLElement && !dialog.contains(active)) opener.current = active;
    dialog.showModal();
    lockScroll();
    dialog.querySelector<HTMLElement>("[data-autofocus]")?.focus({ preventScroll: true });

    const onCancel = (event: Event) => {
      event.preventDefault();
      // An enlarged image inside the dialog handles Escape itself.
      if (dialog.querySelector("[data-lightbox]")) return;
      requestClose();
    };
    const onClose = () => {
      // The `close` event is dispatched asynchronously: a close() from an earlier effect
      // cleanup (StrictMode remount) can arrive after the dialog was reopened. Ignore it.
      if (dialog.open) return;
      unlockScroll();
      opener.current?.focus({ preventScroll: true });
      onClosed();
    };
    dialog.addEventListener("cancel", onCancel);
    dialog.addEventListener("close", onClose);
    return () => {
      dialog.removeEventListener("cancel", onCancel);
      dialog.removeEventListener("close", onClose);
      if (dialog.open) {
        dialog.close();
        unlockScroll();
      }
    };
    // onClosed is stable for the lifetime of a dialog instance
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [requestClose]);

  return (
    <dialog ref={ref} className="modal" aria-labelledby={labelledBy} aria-describedby={describedBy}>
      <div
        className={`flex h-full w-full ${wrapperClassName}`}
        onClick={(event) => {
          if (event.target === event.currentTarget) requestClose();
        }}
      >
        <div className={`modal-panel ${panelClassName}`}>{children(requestClose)}</div>
      </div>
    </dialog>
  );
}
