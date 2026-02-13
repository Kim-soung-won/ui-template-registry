import { Calendar } from "lucide-react";

interface CalendarIconLabelProps {
  date: string;
}

export function CalendarIconLabel({ date }: CalendarIconLabelProps) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "4px",
      }}
    >
      <Calendar
        style={{
          width: "14px",
          height: "14px",
          marginBottom: "2px",
        }}
      />{" "}
      <div>{date || "정보 없음"}</div>
    </div>
  );
}
