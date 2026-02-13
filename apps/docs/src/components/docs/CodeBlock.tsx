/* -------------------------------------------------------------------------- */
/* 1. CodeBlock Component: 코드 스니펫을 강조 표시하기 위한 컴포넌트               */
/* -------------------------------------------------------------------------- */
interface CodeBlockProps {
  code: string;
}

export function CodeBlock({ code }: CodeBlockProps) {
  return (
    <div className="relative group mt-2">
      <pre className="bg-slate-900 text-slate-50 p-4 rounded-lg overflow-x-auto text-sm leading-relaxed font-mono shadow-inner border border-slate-800">
        <code className="block whitespace-pre">{code.trim()}</code>
      </pre>
      {/* 필요시 복사 버튼 등을 여기에 추가할 수 있습니다 */}
    </div>
  );
}
