import React, { ReactNode } from "react";
import "./icon-and-description-button.css";
import "./button.css";
import type { StyleButtonProps } from "./StyleButton";

interface IconAndDescriptionButtonProps {
  icon: ReactNode;
  title: string;
  description: string;
  color?: StyleButtonProps["color"];
  colorStyle?: React.CSSProperties;
  onClick?: () => void;
  disabled?: boolean;
  className?: string;
}

export function IconAndDescriptionButton({
  icon,
  title,
  description,
  color,
  colorStyle,
  onClick,
  disabled = false,
  className = "",
}: IconAndDescriptionButtonProps) {
  const colorClass = color ? `${color}-btn high-saturation` : "";

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`__icon-desc-btn ${className}`}
    >
      <div
        className={`__icon-desc-btn-icon-wrapper ${colorClass}`}
        style={colorStyle}
      >
        {icon}
      </div>
      <div className="__icon-desc-btn-content">
        <p className="__icon-desc-btn-title">{title}</p>
        <p className="__icon-desc-btn-desc">{description}</p>
      </div>
    </button>
  );
}
