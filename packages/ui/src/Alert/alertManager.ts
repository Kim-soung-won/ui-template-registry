import { AlertContent } from "./CustomAlert";

type Listener = (content: AlertContent | null) => void;

class AlertManager {
  private listener: Listener | null = null;

  subscribe = (listener: Listener) => {
    this.listener = listener;
  };

  show = (content: AlertContent) => {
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

export const alertManager = new AlertManager();
