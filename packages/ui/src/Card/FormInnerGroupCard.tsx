import "./FormGroupCard.css";

interface FormInnerGroupCardProps {
  children: React.ReactNode;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  switchComponent?: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}

export function FormInnerGroupCard({
  children,
  title,
  icon,
  switchComponent,
  style,
  className = "",
  ...rest
}: FormInnerGroupCardProps &
  Omit<React.HTMLAttributes<HTMLDivElement>, "title">) {
  return (
    <div className={`inner-group-card ${className}`} style={style} {...rest}>
      <div className="__title-container">
        <div className="__title">
          {icon}
          {title}
        </div>
        {switchComponent}
      </div>
      {children}
    </div>
  );
}
