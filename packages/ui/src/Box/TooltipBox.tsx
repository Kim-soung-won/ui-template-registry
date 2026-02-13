import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";
import "./tooltip-box.css";

interface TooltipBoxProps {
  message: string;
  children: React.ReactNode;
  className?: string;
}

export function TooltipBox({ message, children, className }: TooltipBoxProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setPosition({
        top: rect.top + window.scrollY,
        left: rect.left + window.scrollX + rect.width / 2,
      });
      setIsOpen(true);
    }
  };

  const handleMouseLeave = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    if (isOpen && tooltipRef.current) {
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const triggerRect = triggerRef.current?.getBoundingClientRect();

      if (triggerRect) {
        setPosition((prev) => ({
          top: prev.top - tooltipRect.height - 8,
          left: prev.left - tooltipRect.width / 2,
        }));
      }
    }
  }, [isOpen]);

  return (
    <>
      <div
        ref={triggerRef}
        className={`__tooltip-box-wrapper ${className || ""}`}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {children}
      </div>
      {isOpen &&
        createPortal(
          <span
            ref={tooltipRef}
            className="__tooltip-box-message"
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
              position: "absolute",
              visibility: "visible",
              opacity: 1,
              transform: "none",
            }}
          >
            {message}
          </span>,
          document.body,
        )}
    </>
  );
}
