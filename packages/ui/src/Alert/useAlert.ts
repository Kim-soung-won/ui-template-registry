import { alertManager } from "./alertManager";

export function useAlert() {
  return {
    show: alertManager.show,
    hide: alertManager.hide,
  };
}
