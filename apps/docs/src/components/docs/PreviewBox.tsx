interface PreviewBoxProps {
  children: React.ReactNode;
}

export function PreviewBox({ children }: PreviewBoxProps) {
  return (
    <div className="mt-4 p-6 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-950/50 flex flex-wrap items-center justify-center gap-6 shadow-sm">
      {children}
    </div>
  );
}
