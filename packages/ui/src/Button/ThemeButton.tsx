import { Moon, Sun } from "lucide-react";

interface ThemeButtonProps {
  isDark: boolean;
  toggleTheme: () => void;
  className?: string;
  style?: React.CSSProperties;
}

export function ThemeButton(props: ThemeButtonProps) {
  const { isDark, toggleTheme, className, style } = props;

  return (
    <button className={`${className} `} style={style} onClick={toggleTheme}>
      {isDark ? (
        <Sun size={30} color="#FACC15" />
      ) : (
        <Moon size={30} color="#6B7280" />
      )}
    </button>
  );
}
