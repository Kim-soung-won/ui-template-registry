import "./outline-card.css";

interface OutLineCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  color?:
    | "slate"
    | "gray"
    | "red"
    | "yellow"
    | "green"
    | "blue"
    | "indigo"
    | "purple"
    | "pink"
    | "cyan";
}

export function OutLineCard(props: OutLineCardProps) {
  const { children, className = "", style, color } = props;
  const combinedClassName = ["outline-card", color ? color : "", className]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={combinedClassName} style={style}>
      {children}
    </div>
  );
}
