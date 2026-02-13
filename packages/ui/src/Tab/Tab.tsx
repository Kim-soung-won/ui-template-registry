import { ReactNode } from "react";
import "./tab.css";

export type TabItem = {
  id: string;
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
  count?: number;
};

export type TabProps = {
  items: TabItem[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
  color?:
    | "blue"
    | "gray"
    | "red"
    | "green"
    | "yellow"
    | "purple"
    | "pink"
    | "cyan"
    | "common";
  buttonClassName?: string;
  between?: boolean; // justify-content between 제거 옵션
};

export function Tab({
  items,
  activeTab,
  onTabChange,
  className = "",
  buttonClassName = "",
  color = "blue",
  between = true,
}: TabProps) {
  return (
    <div className={`tab-container ${className}`}>
      <div className="tab-border">
        <div className={`tab-list ${between ? "tab-between" : ""} `}>
          {items.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`tab-button ${
                  isActive ? `tab-active ${color}` : ""
                } ${buttonClassName ?? ""}
                }`}
              >
                {item.icon && <span className="tab-icon">{item.icon}</span>}
                <span className="tab-label">{item.label}</span>
                {(item.badge !== undefined || item.count !== undefined) && (
                  <span
                    className={`tab-badge ${
                      isActive ? `tab-badge-active ${color}` : ""
                    }`}
                  >
                    {item.badge ?? item.count}
                  </span>
                )}
                {isActive && <div className={`tab-indicator ${color}`}></div>}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
