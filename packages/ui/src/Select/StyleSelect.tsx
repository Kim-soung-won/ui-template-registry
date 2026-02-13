import "./select.css";

interface StyleSelectProps {
  options: { label: string; value: string }[];
  value?: string;
  onChange?: (value: string) => void;
}

export function StyleSelect({ options, value, onChange }: StyleSelectProps) {
  return (
    <select
      value={value}
      className="__select"
      onChange={(e) => onChange?.(e.target.value)}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
