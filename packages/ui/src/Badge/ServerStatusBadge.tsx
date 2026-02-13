import { CSSProperties } from "react";

interface ServerStatusBadgeProps {
  status: string;
}

export function ServerStatusBadge(props: ServerStatusBadgeProps) {
  const status: CSSProperties =
    props.status === "active"
      ? {
          backgroundColor: "#22c55e",
        }
      : {
          backgroundColor: "#94a3b8",
        };
  const label = props.status === "active" ? "활성" : "비활성";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "8px",
      }}
    >
      <div
        style={{
          width: "0.5rem",
          height: "0.5rem",
          borderRadius: "9999px",
          ...status,
        }}
      ></div>
      {label}
    </div>
  );
}
