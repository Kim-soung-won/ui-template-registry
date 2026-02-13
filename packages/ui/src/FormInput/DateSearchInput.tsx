import { Calendar } from "lucide-react";
import "./DateSearchInput.css";
import { useMemo, useRef } from "react";

interface DateSearchInputProps {
  startDate: string;
  endDate: string;
  setStartDate: (date: string) => void;
  setEndDate: (date: string) => void;
  startLabel?: string;
  endLabel?: string;
  containerClassName?: string;
  inputClassName?: string;
  style?: React.CSSProperties;
}

export function DateSearchInput({
  startDate,
  endDate,
  setStartDate,
  setEndDate,
  startLabel = "시작일",
  endLabel = "종료일",
  containerClassName = "",
  inputClassName = "",
  style,
}: DateSearchInputProps) {
  const startInputRef = useRef<HTMLInputElement>(null);
  const endInputRef = useRef<HTMLInputElement>(null);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    e.preventDefault();
  };
  const handleWrapperClick = (inputRef: React.RefObject<HTMLInputElement>) => {
    inputRef.current?.showPicker();
  };

  // endDate보다 하루 전 날짜 계산
  const maxStartDate = useMemo(() => {
    if (!endDate) return undefined;
    const date = new Date(endDate);
    date.setDate(date.getDate() - 1);
    return date.toISOString().split("T")[0];
  }, [endDate]);

  // startDate보다 하루 후 날짜 계산
  const minEndDate = useMemo(() => {
    if (!startDate) return undefined;
    const date = new Date(startDate);
    date.setDate(date.getDate() + 1);
    return date.toISOString().split("T")[0];
  }, [startDate]);
  return (
    <div
      className={`date-search-container ${containerClassName}`}
      style={style}
    >
      <div
        className="date-input-wrapper"
        onClick={() => handleWrapperClick(startInputRef)}
      >
        <label className="date-input-label">{startLabel}</label>
        <input
          ref={startInputRef}
          type="date"
          value={startDate}
          onChange={(e) => setStartDate(e.target.value)}
          onKeyDown={handleKeyDown}
          className={`date-input ${inputClassName}`}
          max={maxStartDate}
          aria-label={startLabel}
        />
        <Calendar className="calendar-icon" aria-hidden="true" />
      </div>

      <span className="date-separator" aria-hidden="true">
        ~
      </span>

      <div
        className="date-input-wrapper"
        onClick={() => handleWrapperClick(endInputRef)}
      >
        <label className="date-input-label">{endLabel}</label>
        <input
          ref={endInputRef}
          type="date"
          value={endDate}
          onKeyDown={handleKeyDown}
          onChange={(e) => setEndDate(e.target.value)}
          className={`date-input ${inputClassName}`}
          min={minEndDate}
          aria-label={endLabel}
        />
        <Calendar className="calendar-icon" aria-hidden="true" />
      </div>
    </div>
  );
}
