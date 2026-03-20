import { useEffect, useRef, useId, useCallback } from "react";
import { createPortal } from "react-dom";
import "./Modal.css";


/**
 * Modal — reusable, accessible overlay component
 * Supports three display modes: modal (centered dialog), drawer (side panel), sidebar (persistent panel)
 *
 * Props:
 *   open          — boolean: controls visibility
 *   onClose       — callback fired on close (Escape, backdrop click, close button)
 *   mode          — "modal" | "drawer" | "sidebar" (default: "modal")
 *   placement     — "left" | "right" (for drawer/sidebar, default: "right")
 *   title         — heading text rendered inside the panel (required for accessibility)
 *   description   — optional subtitle / description text below the title
 *   children      — panel body content
 *   footer        — optional ReactNode rendered in the footer slot
 *   size          — "sm" | "md" | "lg" (default: "md") — controls panel width/max-width
 *   closeLabel    — aria-label for the close button (default: "Close")
 *   hideCloseButton — hides the × button when true (default: false)
 *   preventBackdropClose — disables closing on backdrop click (default: false)
 */
export default function Modal({
  open = false,
  onClose,
  mode = "modal",
  placement = "right",
  title,
  description,
  children,
  footer,
  size = "md",
  closeLabel = "Close",
  hideCloseButton = false,
  preventBackdropClose = false,
}) {
  const uid = useId();
  const titleId = `${uid}-title`;
  const descId = `${uid}-desc`;

  const panelRef = useRef(null);
  const previousFocusRef = useRef(null);

  // ── Focus trap ────────────────────────────────────────────
  const getFocusable = useCallback(() => {
    if (!panelRef.current) return [];
    return Array.from(
      panelRef.current.querySelectorAll(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.closest('[aria-hidden="true"]'));
  }, []);

  const trapFocus = useCallback(
    (e) => {
      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    },
    [getFocusable]
  );

  // ── Keyboard listeners ────────────────────────────────────
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose?.();
      }
      trapFocus(e);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose, trapFocus]);

  // ── Focus management ──────────────────────────────────────
  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement;
      // Defer focus to next frame so panel has rendered
      requestAnimationFrame(() => {
        const first = getFocusable()[0];
        first ? first.focus() : panelRef.current?.focus();
      });
    } else {
      previousFocusRef.current?.focus();
    }
  }, [open, getFocusable]);

  // ── Body scroll lock (modal + drawer) ────────────────────
  useEffect(() => {
    if (mode === "sidebar") return;
    if (open) {
      const scrollbarWidth =
        window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = "hidden";
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    } else {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    }
    return () => {
      document.body.style.overflow = "";
      document.body.style.paddingRight = "";
    };
  }, [open, mode]);

  // ── Backdrop click ────────────────────────────────────────
  const handleBackdropClick = (e) => {
    if (preventBackdropClose) return;
    if (e.target === e.currentTarget) onClose?.();
  };

  // ── Render nothing when closed (sidebar stays mounted) ───
  const isSidebar = mode === "sidebar";
  if (!open && !isSidebar) return null;

  const roleAttr = mode === "modal" ? "dialog" : "complementary";
  const hasDescription = !!description;

  const panel = (
    <>
      {/* Backdrop — only for modal and drawer */}
      {mode !== "sidebar" && (
        <div
          className={`modal__backdrop modal__backdrop--${mode}${open ? " modal__backdrop--visible" : ""}`}
          aria-hidden="true"
          onClick={handleBackdropClick}
        />
      )}

      {/* Panel */}
      <div
        ref={panelRef}
        role={roleAttr}
        aria-modal={mode !== "sidebar" ? "true" : undefined}
        aria-labelledby={title ? titleId : undefined}
        aria-describedby={hasDescription ? descId : undefined}
        aria-hidden={isSidebar && !open ? "true" : undefined}
        tabIndex={-1}
        className={[
          "modal__panel",
          `modal__panel--${mode}`,
          mode !== "modal" ? `modal__panel--${placement}` : "",
          `modal__panel--${size}`,
          open ? "modal__panel--open" : "",
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {/* Header */}
        <div className="modal__header">
          <div className="modal__header-text">
            {title && (
              <h2 id={titleId} className="modal__title">
                {title}
              </h2>
            )}
            {description && (
              <p id={descId} className="modal__description">
                {description}
              </p>
            )}
          </div>

          {!hideCloseButton && (
            <button
              type="button"
              className="modal__close"
              onClick={onClose}
              aria-label={closeLabel}
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M2 2L14 14M14 2L2 14"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          )}
        </div>

        {/* Divider */}
        <div className="modal__divider" aria-hidden="true" />

        {/* Body */}
        <div className="modal__body" tabIndex={0} role="region" aria-label="Dialog content">
          {children}
        </div>

        {/* Footer */}
        {footer && (
          <>
            <div className="modal__divider" aria-hidden="true" />
            <div className="modal__footer">{footer}</div>
          </>
        )}
      </div>
    </>
  );

  // Modal and drawer render into a portal; sidebar renders inline
  return isSidebar
    ? createPortal(panel, document.body)
    : createPortal(
        <div className="modal__root" role="presentation">
          {panel}
        </div>,
        document.body
      );
}