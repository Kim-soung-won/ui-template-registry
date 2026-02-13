import { CSSProperties } from "react";
import "./page-loading.css";
import { LoaderCircle } from "lucide-react";

interface PageLoadingSpinner {
  style?: CSSProperties;
  message?: string;
}

export function PageLoadingSpinner({ style, message }: PageLoadingSpinner) {
  return (
    <div className="__page-loading_container" style={style}>
      <LoaderCircle className="__page-loading_spinner" size={48} />
      <p className="__page-loading_label">{message}</p>
    </div>
  );
}
