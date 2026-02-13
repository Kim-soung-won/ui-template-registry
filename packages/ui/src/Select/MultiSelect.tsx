import { ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./multi-select.css";

export type SelectOption = {
  label: string;
  value: string;
};

interface MultipleSelectProps {
  domainIcon: React.ReactNode;
  domainName: string;
  allOptions: SelectOption[];
  selectedOptions: SelectOption[];
  selectHandler: (options: SelectOption) => void;
}

export function MultiSelect({
  domainIcon,
  domainName,
  allOptions,
  selectedOptions,
  selectHandler,
}: MultipleSelectProps) {
  const [showDeptSelect, setShowDeptSelect] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target as Node)
      ) {
        setShowDeptSelect(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [wrapperRef]);

  const getSelectedText = () => {
    if (selectedOptions.length === 0) {
      return "선택하세요";
    } else {
      return `${selectedOptions.length}개 ${domainName} 선택됨`;
    }
  };

  return (
    <div ref={wrapperRef}>
      <label className="__multi-selecter-label">
        {`허용할 ${domainName} 선택 (다중 선택 가능)`}
      </label>

      <div className="__multi-selecter-wrapper">
        <button
          type="button"
          onClick={() => setShowDeptSelect(!showDeptSelect)}
          className="__multi-selecter-button"
        >
          <div className="__multi-selecter-text-container">
            {domainIcon}
            <span className="__multi-selecter-text">{getSelectedText()}</span>
          </div>
          <ChevronDown
            size={16}
            className={`__multi-selecter-icon ${
              showDeptSelect ? "rotated" : ""
            }`}
          />
        </button>

        {showDeptSelect && (
          <div className="__multi-selecter-dropdown">
            {allOptions.length === 0 ? (
              <div className="__multi-selecter-empty">
                선택할 수 있는 {domainName}이 없습니다.
              </div>
            ) : (
              allOptions.map((option) => (
                <label key={option.value} className="__multi-selecter-option">
                  <input
                    type="checkbox"
                    checked={selectedOptions.some(
                      (opt) => opt.value === option.value
                    )}
                    onChange={() => selectHandler(option)}
                    className="__multi-selecter-checkbox"
                  />
                  {domainIcon}
                  <span className="__multi-selecter-option-text">
                    {option.label}
                  </span>
                </label>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
