import "./badge.css";
import React, { CSSProperties } from "react";

export type BadgeProps = {
  className?: string;
  children?: React.ReactNode;
  disabled?: boolean;
  style?: CSSProperties;
  color?:
    | "green"
    | "purple"
    | "blue"
    | "red"
    | "orange"
    | "common"
    | "aqua"
    | "gray"
    | "black"
    | "pink";
  size?: "sm" | "md" | "lg";
};

export function Badge({
  className = "",
  children,
  disabled,
  style,
  color,
  size = "md",
}: BadgeProps) {
  const combinedClassName = [
    "__badge",
    `__badge-${size}`,
    color,
    className,
    disabled ? "disabled" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span style={style} className={combinedClassName}>
      {children}
    </span>
  );
}
