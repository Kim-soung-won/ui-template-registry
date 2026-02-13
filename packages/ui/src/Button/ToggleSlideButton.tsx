import { useState } from "react";
import "./toggle-slide-btn.css"; // (이 CSS 파일이 필요합니다)
import { ChevronDown, ChevronRight } from "lucide-react";

interface ToggleSlideButtonProps {
  title: React.ReactNode;
  isToggled?: boolean;
  onToggle?: (toggled: boolean) => void;
  defaultToggled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  options: Array<{ label: string; onClick: () => void }>;
}

export function ToggleSlideButton(props: ToggleSlideButtonProps) {
  const {
    title,
    isToggled,
    onToggle,
    defaultToggled,
    className,
    style,
    options = [],
  } = props;

  const isControlled = isToggled !== undefined;

  const [internalToggled, setInternalToggled] = useState<boolean>(
    defaultToggled ?? false
  );

  const toggled = isControlled ? isToggled : internalToggled;

  const handleToggle = () => {
    const newState = !toggled;
    if (!isControlled) {
      setInternalToggled(newState);
    }
    if (onToggle) {
      onToggle(newState);
    }
  };

  return (
    <div className={`toggle-slide-container ${className}`} style={style}>
      <div className="toggle-slide-button" onClick={handleToggle}>
        <div className={toggled ? "toggled" : ""}>{title}</div>
        {toggled ? <ChevronDown size={20} /> : <ChevronRight size={20} />}
      </div>

      {toggled &&
        options.map((option, index) => (
          <div
            key={index}
            className="toggle-slide-content"
            onClick={option.onClick}
          >
            {option.label}
          </div>
        ))}
    </div>
  );
}
