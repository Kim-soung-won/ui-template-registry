import { CSSProperties } from "react";
import "./page-error.css";
import { AlertTriangle, RefreshCw } from "lucide-react";

interface ErrorSuspenseProps {
  style?: CSSProperties;
  title?: string;
  message?: string;
  onRetry?: () => void;
  retryLabel?: string;
}

export function ErrorSuspense({
  style,
  title = "오류가 발생했습니다",
  message = "잠시 후 다시 시도해주세요.",
  onRetry,
  retryLabel = "다시 시도",
}: ErrorSuspenseProps) {
  return (
    <div className="__page-error_container" style={style}>
      <div className="__page-error_icon_wrapper">
        <AlertTriangle size={36} strokeWidth={2} />
      </div>
      <h3 className="__page-error_title">{title}</h3>
      <p className="__page-error_message">{message}</p>
      {onRetry && (
        <button className="__page-error_button" onClick={onRetry}>
          <RefreshCw size={16} />
          <span>{retryLabel}</span>
        </button>
      )}
    </div>
  );
}
