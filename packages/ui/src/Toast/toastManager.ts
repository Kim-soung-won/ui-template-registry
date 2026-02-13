import { ToastProps } from "./CustomToast";

type Listener = (content: ToastProps | null) => void;

class ToastManager {
  private listener: Listener | null = null;

  subscribe = (listener: Listener) => {
    this.listener = listener;
  };

  show = (content: ToastProps) => {
    if (this.listener) {
      this.listener(content);
    }
  };

  hide = () => {
    if (this.listener) {
      this.listener(null);
    }
  };
}

export const toastManager = new ToastManager();
