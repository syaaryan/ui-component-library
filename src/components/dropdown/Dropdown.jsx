import { useState, useRef, useEffect, useId } from "react";
import "./Dropdown.css";

/**
 * Dropdown — reusable, accessible actions menu
 *
 * Props:
 *   label       — trigger button label (default: "Actions")
 *   items       — array of item objects:
 *                   { label, onClick, disabled, dividerAbove }
 *                   dividerAbove: true adds a separator above this item
 */
export default function Dropdown({ label = "Actions", items = [] }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  const menuId = `${uid}-menu`;
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  // Close on outside click or Escape
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    const handleClickOutside = (e) => {
      if (
        !triggerRef.current?.contains(e.target) &&
        !menuRef.current?.contains(e.target)
      ) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Arrow-key navigation within the menu
  const handleMenuKeyDown = (e) => {
    const focusable = Array.from(
      menuRef.current?.querySelectorAll(
        '.dropdown__item:not([aria-disabled="true"])'
      ) ?? []
    );
    const idx = focusable.indexOf(document.activeElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      focusable[(idx + 1) % focusable.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      focusable[(idx - 1 + focusable.length) % focusable.length]?.focus();
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  };

  // Focus first item when menu opens
  useEffect(() => {
    if (open) {
      const first = menuRef.current?.querySelector(
        '.dropdown__item:not([aria-disabled="true"])'
      );
      first?.focus();
    }
  }, [open]);

  return (
    <div className="dropdown">
      {/* Trigger */}
      <button
        ref={triggerRef}
        type="button"
        className={`dropdown__trigger${open ? " dropdown__trigger--open" : ""}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
      >
        <span className="dropdown__trigger-label">{label}</span>
        <span className="dropdown__chevron" aria-hidden="true">
          <svg
            width="12"
            height="12"
            viewBox="0 0 12 12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className={`dropdown__chevron-icon${open ? " dropdown__chevron-icon--open" : ""}`}
          >
            <path
              d="M2 4L6 8L10 4"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </button>

      {/* Menu */}
      {open && (
        <ul
          id={menuId}
          ref={menuRef}
          role="menu"
          className="dropdown__menu"
          onKeyDown={handleMenuKeyDown}
        >
          {items.map((item, i) => (
            <li
              key={i}
              role="none"
              className={item.dividerAbove ? "dropdown__divider-group" : undefined}
            >
              <button
                role="menuitem"
                type="button"
                className="dropdown__item"
                disabled={item.disabled}
                aria-disabled={item.disabled ?? false}
                onClick={() => {
                  if (!item.disabled) {
                    item.onClick?.();
                    setOpen(false);
                    triggerRef.current?.focus();
                  }
                }}
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}