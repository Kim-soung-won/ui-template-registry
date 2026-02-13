import "./Grid.css";

export function Grid({
  children,
  style,
  className = "",
}: {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div className={`custom-grid ${className}`} style={style}>
      {children}
    </div>
  );
}

interface GridItemProps {
  colSpan: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export function GridItem({
  colSpan,
  children,
  style,
  className = "",
}: GridItemProps) {
  return (
    <div
      className={`custom-grid-item custom-grid-item-${colSpan} ${className}`}
      style={style}
    >
      {children}
    </div>
  );
}
