import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { alertManager } from "./alertManager";

import "./alert.css";
import { AlertCircle } from "lucide-react";
import { CancelButton, ConfirmButton } from "../Button/StyleButton";

export type AlertContent = {
  message?: string;
  children?: React.ReactNode;
  onConfirm?: () => void;
  type?: "info" | "warning" | "error";
  isLoading?: boolean;
};

export function CustomAlert() {
  const [alertContent, setAlertContent] = useState<AlertContent | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    alertManager.subscribe((content) => {
      if (content) {
        setIsExiting(false);
        setAlertContent(content);
      } else {
        setAlertContent(null);
      }
    });
  }, []);

  const startExitAnimation = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      alertManager.hide();
    }, 300);
  }, []); // 의존성 없음

  const handleConfirm = useCallback(() => {
    alertContent?.onConfirm?.();
    startExitAnimation(); // 확인 후 퇴장 애니메이션 시작
  }, [alertContent, startExitAnimation]);

  const handleCancel = useCallback(() => {
    startExitAnimation(); // 취소 시 퇴장 애니메이션 시작
  }, [startExitAnimation]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopImmediatePropagation();
        handleCancel();
      }
    };
    if (alertContent) {
      document.addEventListener("keydown", handleKeyDown, true);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [alertContent, handleCancel]);

  if (!alertContent) {
    return null;
  }

  const AlertIcon = () => {
    if (!alertContent.type) return <></>;
    if (alertContent.type === "info") {
      return <AlertCircle size={40} color="blue" />;
    }
    if (alertContent.type === "warning") {
      return <AlertCircle size={40} color="orange" />;
    }
    if (alertContent.type === "error") {
      return <AlertCircle size={40} color="red" />;
    }
  };
  const handleBackdropClick = (e: any) => {
    if (e.target === e.currentTarget) {
      handleCancel();
    }
  };

  return createPortal(
    <div className="__alert-backdrop" onClick={handleBackdropClick}>
      <div className={`__alert-container ${isExiting ? "exit" : "enter"}`}>
        <div className={`custom-card __alert-card`}>
          <div className="__alert-content">
            {AlertIcon()}
            {alertContent.message && alertContent.message}
            {alertContent.children && alertContent.children}
          </div>
          <div className="__alert-footer">
            <CancelButton
              style={{ fontSize: "0.875rem" }}
              onClick={handleCancel}
            >
              닫기
            </CancelButton>
            {alertContent.onConfirm && (
              <ConfirmButton
                disabled={alertContent.isLoading}
                style={{ fontSize: "0.875rem" }}
                onClick={handleConfirm}
              >
                확인
              </ConfirmButton>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
}
