import { X } from "lucide-react";
import { DialogBase, DialogBaseProps } from "./base/DialogBase";
import { CloseButton, ConfirmButton } from "../Button";

export type DialogProps = {
  title?: React.ReactNode;
  onSubmit?: () => void;
  cancelText?: string;
  confirmText?: string;
  disabled?: boolean;
};

export function Dialog({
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
}: DialogBaseProps & DialogProps) {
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
      <div className="__dialog-body">{children}</div>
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
