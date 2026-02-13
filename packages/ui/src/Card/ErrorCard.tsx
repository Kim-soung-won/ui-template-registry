import { AlertCircle } from "lucide-react";
import "./error-card.css";

export function ErrorCard({ message }: { message: string }) {
  return (
    <div className="error-card-container">
      <AlertCircle size={20} />
      <div>
        <p>오류</p>
        <p>{message}</p>
      </div>
    </div>
  );
}
