import { ButtonHTMLAttributes, useEffect, useRef, useState } from "react";
import "./button.css";
import { ChevronDown } from "lucide-react";

export type StyleButtonProps = {
  key?: string;
  onClick?: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
  type?: "button" | "submit" | "reset";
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
  disabled?: boolean;
  /**
   * If true, uses high-saturation colors (solid bg + white text).
   * @default false
   */
  high?: boolean;
  size?: "md" | "sm";
};

export function Button({
  key,
  onClick = () => {},
  className = "",
  children,
  style,
  type = "button",
  color,
  disabled,
  high = false,
  size = "md",
  ...rest
}: StyleButtonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const colorClass = color ? `${color}-btn` : "";
  const highSaturationClass = high ? "high-saturation" : "";
  const sizeClass = size === "sm" ? "__sm-btn" : "";
  return (
    <button
      key={key}
      type={type}
      className={` ${colorClass} ${highSaturationClass} __btn ${className} ${sizeClass}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
      {...rest}
    >
      {children}
    </button>
  );
}

export function EditButton(props: Omit<StyleButtonProps, "color">) {
  return <Button {...props} className={`edit-btn ${props.className || ""}`} />;
}

export function DeleteButton(props: Omit<StyleButtonProps, "color">) {
  return (
    <Button {...props} className={`delete-btn ${props.className || ""}`} />
  );
}

export function PlaygroundButton(props: Omit<StyleButtonProps, "color">) {
  return (
    <Button {...props} className={`playground-btn ${props.className || ""}`} />
  );
}

export function SaveButton(props: Omit<StyleButtonProps, "color">) {
  return <Button {...props} className={`save-btn ${props.className || ""}`} />;
}

export function CancelButton(props: Omit<StyleButtonProps, "color">) {
  return (
    <Button {...props} className={`cancel-btn ${props.className || ""}`} />
  );
}

export function CloseButton(props: Omit<StyleButtonProps, "color">) {
  return <Button {...props} className={`close-btn ${props.className || ""}`} />;
}

export function ConfirmButton(props: Omit<StyleButtonProps, "color">) {
  return (
    <Button {...props} className={`confirm-btn ${props.className || ""}`} />
  );
}

export function ToggleButton(props: {
  checked: boolean;
  handleToggleMode: () => void;
}) {
  const { checked, handleToggleMode } = props;
  return (
    <button
      type="button"
      onClick={handleToggleMode}
      className={`toggle-btn ${checked ? "checked" : ""}`}
    >
      <span className="toggle-btn-switch" />
    </button>
  );
}

export type SplitDropdownItem = {
  label: React.ReactNode;
  onClick: () => void;
  icon?: React.ReactNode;
  className?: string;
};

type SplitButtonProps = Omit<StyleButtonProps, "onClick"> & {
  onClick: (e?: React.MouseEvent<HTMLButtonElement>) => void;
  dropdownItems: SplitDropdownItem[];
};

export function SplitButton({
  children,
  onClick,
  dropdownItems,
  color,
  className = "",
  disabled,
  ...rest
}: SplitButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    // mousedown 이벤트에 리스너 추가
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      // 컴포넌트 언마운트 시 리스너 제거
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  // 드롭다운 버튼 클릭 시 (이벤트 버블링 방지)
  const handleDropdownClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    setIsOpen(!isOpen);
  };

  // 드롭다운 메뉴 아이템 클릭 시
  const handleItemClick = (itemOnClick: () => void) => {
    itemOnClick(); // 아이템의 onClick 실행
    setIsOpen(false); // 드롭다운 닫기
  };

  return (
    <div
      className={`split-button-container ${className}`}
      style={rest.style}
      ref={wrapperRef}
    >
      {/* 두 버튼을 묶는 그룹 */}
      <div className="split-button-group">
        {/* 1. 메인 액션 버튼 */}
        <Button
          color={color}
          onClick={onClick}
          disabled={disabled}
          className="split-button-main" // 스타일링을 위한 클래스
        >
          {children}
        </Button>

        {/* 2. 드롭다운 트리거 버튼 */}
        <Button
          color={color}
          onClick={handleDropdownClick}
          disabled={disabled}
          className="split-button-trigger" // 스타일링을 위한 클래스
          aria-haspopup="true"
          aria-expanded={isOpen}
          title="추가 작업"
        >
          <ChevronDown size={16} />
        </Button>
      </div>

      {/* 3. 드롭다운 메뉴 (isOpen이 true일 때만 렌더링) */}
      {isOpen && dropdownItems.length > 0 && (
        <div className="split-button-dropdown" role="menu">
          {dropdownItems.map((item, index) => (
            <button
              key={index}
              onClick={() => handleItemClick(item.onClick)}
              // 전달받은 className (예: "delete-btn")을 적용
              className={`split-button-item ${item.className || ""}`}
              role="menuitem"
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
