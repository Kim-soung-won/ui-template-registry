import { X } from "lucide-react";
import "./base/dialog.css";
import { DialogBase, DialogBaseProps } from "./base/DialogBase";
import { CloseButton, ConfirmButton } from "../Button";

export type TinyDialogProps = {
  title?: React.ReactNode;
  onSubmit?: () => void;
  cancelText?: string;
  confirmText?: string;
  disabled?: boolean;
};

export function FitDialog({
  onClose,
  children,
  title,
  onSubmit,
  cancelText,
  confirmText,
  size = 6,
  open,
  disabled = false,
  className,
}: DialogBaseProps & TinyDialogProps) {
  return (
    <DialogBase className={className} open={open} onClose={onClose} size={size}>
      {title && (
        <div className="__dialog-header">
          <div className="__dialog-title">{title}</div>
          <div className="__dialog-close-button" onClick={onClose}>
            <X size={22} />
          </div>
        </div>
      )}
      <div className="__fit-dialog-body">{children}</div>
      <div className="__dialog-footer">
        <CloseButton onClick={onClose}>{cancelText || "닫기"}</CloseButton>
        {onSubmit && (
          <ConfirmButton onClick={onSubmit} disabled={disabled}>
            {confirmText || "확인"}
          </ConfirmButton>
        )}
      </div>
    </DialogBase>
  );
}
