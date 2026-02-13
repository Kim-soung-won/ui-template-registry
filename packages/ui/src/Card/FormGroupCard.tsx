import "./FormGroupCard.css";

interface FormGroupCardProps {
  children: React.ReactNode;
  title?: React.ReactNode;
  icon?: React.ReactNode;
  switchComponent?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export function FormGroupCard({
  children,
  title,
  icon,
  className = "",
  switchComponent,
  style,
  ...rest
}: FormGroupCardProps & Omit<React.HTMLAttributes<HTMLDivElement>, "title">) {
  return (
    <div className={`form-group-card ${className}`} style={style} {...rest}>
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
