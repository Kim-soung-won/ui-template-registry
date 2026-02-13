import React from "react";
import { CustomToast, ToastProps } from "./CustomToast";
import "./toast.css";

interface ToastContainerProps {
  toasts: Omit<ToastProps, "onClose">[];
  onClose: (id: string) => void;
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  return (
    <div className="__toast-container">
      {toasts.map((toast) => (
        <CustomToast key={toast.id} {...toast} onClose={onClose} />
      ))}
    </div>
  );
};

export default ToastContainer;
