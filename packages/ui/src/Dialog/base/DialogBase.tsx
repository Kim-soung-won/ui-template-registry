import "./dialog.css";
import { useEffect, useRef } from "react";
import { Grid, GridItem } from "../../Grid";
import { createPortal } from "react-dom";
import { useStyleScope } from "../../Provider";

export type DialogBaseProps = {
  open: boolean;
  onClose: () => void;
  children?: React.ReactNode;
  size?: 0 | 2 | 4 | 6 | 8 | 10 | 12;
  className?: string;
};

export function DialogBase({
  open,
  onClose,
  children,
  size = 6,
  className,
}: DialogBaseProps) {
  const dialogContentRef = useRef<HTMLDivElement>(null);
  const triggerElementRef = useRef<Element | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const getFocusableElements = (): HTMLElement[] => {
      if (!dialogContentRef.current) return [];
      const focusableSelector =
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';
      return Array.from(
        dialogContentRef.current.querySelectorAll(focusableSelector)
      );
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      e.stopImmediatePropagation();
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key === "Tab") {
        const focusableElements = getFocusableElements();
        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };
    if (open) {
      document.body.style.overflow = "hidden";
      triggerElementRef.current = document.activeElement;
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "auto";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
      if (
        triggerElementRef.current &&
        triggerElementRef.current instanceof HTMLElement
      ) {
        triggerElementRef.current.focus();
        triggerElementRef.current = null;
      }
    };
  }, [open]);

  const scopeClass = useStyleScope();

  return (
    open &&
    createPortal(
      <div
        className={scopeClass + ` __dialog-container ${className || ""}`}
        onClick={onClose}
      >
        <Grid style={{ height: "auto" }}>
          <GridItem colSpan={(12 - size) / 2}>
            <></>
          </GridItem>
          <GridItem colSpan={size} className="__dialog-content">
            <div
              onClick={(e) => e.stopPropagation()}
              className="__dialog-inner-content"
              ref={dialogContentRef}
              aria-modal="true"
              tabIndex={-1}
            >
              {children}
            </div>
          </GridItem>
          <GridItem colSpan={(12 - size) / 2}>
            <></>
          </GridItem>
        </Grid>
      </div>,
      document.body
    )
  );
}
