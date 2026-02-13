import { Badge, BadgeProps } from ".";
import "./tooltip-badge.css";
import React, { useState, useRef, useEffect } from "react";
import { createPortal } from "react-dom";

interface TooltipBadgeProps extends BadgeProps {
  message: string;
}

export function TooltipBadge(props: TooltipBadgeProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState({ top: 0, left: 0 });
  const triggerRef = useRef<HTMLSpanElement>(null);
  const tooltipRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      // Calculate center position above the element
      // Initial calculation, might need adjustment after tooltip renders and we know its size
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

  // Adjust position once tooltip is mounted (to center it)
  useEffect(() => {
    if (isOpen && tooltipRef.current) {
      const tooltipRect = tooltipRef.current.getBoundingClientRect();
      const triggerRect = triggerRef.current?.getBoundingClientRect();

      if (triggerRect) {
        setPosition((prev) => ({
          top: prev.top - tooltipRect.height - 8, // 8px gap
          left: prev.left - tooltipRect.width / 2,
        }));
      }
    }
  }, [isOpen]);

  return (
    <>
      <span
        ref={triggerRef}
        className="__tooltip-wrapper"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <Badge {...props}>{props.children}</Badge>
      </span>
      {isOpen &&
        createPortal(
          <span
            ref={tooltipRef}
            className="__tooltip-message"
            style={{
              top: `${position.top}px`,
              left: `${position.left}px`,
              position: "absolute",
              visibility: "visible", // override css hidden
              opacity: 1, // override css opacity
              transform: "none", // remove transform from css if any
            }}
          >
            {props.message}
          </span>,
          document.body,
        )}
    </>
  );
}
