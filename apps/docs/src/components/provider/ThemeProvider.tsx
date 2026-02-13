"use client";

import { ThemeProvider, ThemeProviderProps } from "next-themes";

export function ThemeProviders({ children, ...props }: ThemeProviderProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </ThemeProvider>
  );
}
