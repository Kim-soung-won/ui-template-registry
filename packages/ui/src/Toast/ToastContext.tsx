import React, { createContext, useContext, useState, useCallback } from "react";
import ToastContainer from "./ToastContainer";
import { ToastType } from "./CustomToast";

interface ToastData {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

/**
 * Toast Context Type
 * showToast: 토스트 표시 함수
 * success: 성공 토스트 표시 함수
 * error: 오류 토스트 표시 함수
 * warning: 경고 토스트 표시 함수
 * info: 정보 토스트 표시 함수
 * loading: 로딩 토스트 표시 함수
 * dismissToast: 특정 ID의 토스트 제거 함수
 */
interface ToastContextType {
  showToast: (
    type: ToastType,
    message: string,
    duration?: number
  ) => string | void;
  success: (message: string, duration?: number) => void;
  error: (message: string, duration?: number) => void;
  warning: (message: string, duration?: number) => void;
  info: (message: string, duration?: number) => void;
  loading: (message: string) => string;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const showToast = useCallback(
    (type: ToastType, message: string, duration = 3000) => {
      const id = `toast-${Date.now()}-${Math.random()}`;
      const newToast: ToastData = { id, type, message, duration };

      setToasts((prev) => [...prev, newToast]);

      if (type === "loading") {
        return id;
      }
    },
    []
  );

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const success = useCallback(
    (message: string, duration?: number) => {
      showToast("success", message, duration);
    },
    [showToast]
  );

  const error = useCallback(
    (message: string, duration?: number) => {
      showToast("error", message, duration);
    },
    [showToast]
  );

  const warning = useCallback(
    (message: string, duration?: number) => {
      showToast("warning", message, duration);
    },
    [showToast]
  );

  const info = useCallback(
    (message: string, duration?: number) => {
      showToast("info", message, duration);
    },
    [showToast]
  );

  const loading = useCallback(
    (message: string): string => {
      // loading 일 경우 수동 제거를 위해 ID 반환
      return showToast("loading", message) as string;
    },
    [showToast]
  );

  const dismissToast = useCallback(
    (id: string) => {
      setToasts((prevToasts) => {
        const toastToClose = prevToasts.find((t) => t.id === id);
        if (toastToClose) {
          removeToast(id);
          return prevToasts.filter((t) => t.id !== id);
        }
        return prevToasts;
      });
    },
    [removeToast]
  );

  return (
    <ToastContext.Provider
      value={{
        showToast,
        success,
        error,
        warning,
        info,
        loading,
        dismissToast,
      }}
    >
      {children}
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
