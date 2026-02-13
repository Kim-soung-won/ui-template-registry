import { X } from "lucide-react";
import "./ArrayContentButton.css";

interface ArrayContentButtonProps {
  label: string;
  removeInstance: (item: string) => void;
}

export function ArrayContentButton({
  label,
  removeInstance,
}: ArrayContentButtonProps) {
  return (
    <div className="__array-item" onClick={() => removeInstance(label)}>
      {label}
      <X size={14} />
    </div>
  );
}
