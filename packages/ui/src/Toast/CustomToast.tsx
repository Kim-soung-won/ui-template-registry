import React, { useEffect, useMemo, useState } from "react";
import {
  CheckCircle,
  AlertCircle,
  Info,
  X,
  AlertTriangle,
  LoaderCircle,
} from "lucide-react";
import "./toast.css";

export type ToastType = "success" | "error" | "warning" | "info" | "loading";

export type ToastProps = {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
  onClose?: (id: string) => void;
};

export const CustomToast: React.FC<ToastProps> = ({
  id,
  type,
  message,
  duration = 3000,
  onClose,
}) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (type !== "loading") {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => onClose(id), 300);
  };

  const configs = useMemo(
    () => ({
      success: {
        icon: CheckCircle,
        className: "__toast-success",
      },
      error: {
        icon: AlertCircle,
        className: "__toast-error",
      },
      warning: {
        icon: AlertTriangle,
        className: "__toast-warning",
      },
      info: {
        icon: Info,
        className: "__toast-info",
      },
      loading: {
        icon: LoaderCircle,
        className: "__toast-loading",
      },
    }),
    []
  );

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div
      className={`__toast ${config.className} ${
        isVisible ? "__toast-enter" : "__toast-exit"
      }`}
    >
      <Icon className="__toast-icon" size={24} />
      <p className="__toast-message">{message}</p>
      <button
        onClick={handleClose}
        className="__toast-close"
        aria-label="Close notification"
      >
        <X size={20} />
      </button>
    </div>
  );
};
