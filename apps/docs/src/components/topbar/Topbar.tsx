"use client";
import { Grid, GridItem, ThemeButton } from "@we/ai-template";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function Topbar() {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);
  if (!mounted) {
    return null;
  }
  const isDark = theme === "dark";
  const toggleTheme = () => {
    setTheme(isDark ? "light" : "dark");
  };
  return (
    <Grid>
      <GridItem colSpan={2}>
        <div className="text-2xl font-semibold p-5">AI 제품 공용 UI Docs</div>
      </GridItem>
      <GridItem colSpan={9} className="flex items-center justify-center">
        <pre>npm i @we/ai-template</pre>
      </GridItem>
      <GridItem colSpan={1}>
        <div className="w-full flex justify-end p-5">
          <ThemeButton
            isDark={isDark}
            className="text-yellow-500 bg-transparent border-none"
            toggleTheme={toggleTheme}
          />
        </div>
      </GridItem>
    </Grid>
  );
}
