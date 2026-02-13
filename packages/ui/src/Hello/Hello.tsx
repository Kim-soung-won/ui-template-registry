import React from "react";
import classNames from "classnames";

export interface HelloProps {
  /**
   * The name to display
   */
  name: string;
  /**
   * The color of the text
   */
  color?: "blue" | "green" | "red";
  className?: string;
}

/**
 * A simple Hello component to demonstrate shared library capabilities.
 */
export const Hello = ({ name, color = "blue", className }: HelloProps) => {
  const colorClasses = {
    blue: "text-blue-500",
    green: "text-green-500",
    red: "text-red-500",
  };

  return (
    <div
      className={classNames(
        "p-4 border rounded shadow-sm",
        colorClasses[color],
        className,
      )}
    >
      <h1 className="text-xl font-bold">Hello, {name}!</h1>
      <p className="text-sm text-gray-500">
        This is a shared component from @packages/ui.
      </p>
    </div>
  );
};
