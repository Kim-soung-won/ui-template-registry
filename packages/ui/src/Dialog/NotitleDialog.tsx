import { X } from "lucide-react";
import "./base/dialog.css";
import { useEffect } from "react";
import { DialogBase, DialogBaseProps } from "./base/DialogBase";

export function NoTitleDialog({
  onClose,
  children,
  size = 6,
  open,
  className,
}: DialogBaseProps) {
  return (
    <DialogBase className={className} open={open} onClose={onClose} size={size}>
      <div
        style={{
          display: "flex",
          justifyContent: "end",
          padding: "1rem",
        }}
      >
        <div className="__dialog-close-button" onClick={onClose}>
          <X size={22} />
        </div>
      </div>
      {children}
    </DialogBase>
  );
}
