"use client";

import { TooltipBox } from "@we/ai-template"; // Box에서 import

/* * =========================================
 * Helper Components (for Docs)
 * =========================================
 */

/** Simple Code Block */
function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-slate-800 dark:bg-slate-900 text-white p-4 rounded-lg overflow-x-auto text-sm mt-2">
      <code>{code.trim()}</code>
    </pre>
  );
}

/** Preview Box */
function PreviewBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-6 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
      {children}
    </div>
  );
}

/** API Table */
function ApiTable({
  data,
}: {
  data: { prop: string; type: string; default: string; desc: string }[];
}) {
  return (
    <div className="overflow-x-auto mt-4">
      <table className="w-full min-w-[600px] border-collapse text-left">
        <thead className="border-b border-slate-300 dark:border-slate-700">
          <tr>
            <th className="p-2 w-1/4">Prop</th>
            <th className="p-2 w-1/4">Type</th>
            <th className="p-2 w-1/4">Default</th>
            <th className="p-2 w-1/2">Description</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.prop}
              className="border-b border-slate-200 dark:border-slate-800"
            >
              <td className="p-2 font-mono text-sm text-pink-600 dark:text-pink-400">
                {row.prop}
              </td>
              <td className="p-2 font-mono text-sm text-blue-600 dark:text-blue-400">
                {row.type}
              </td>
              <td className="p-2 font-mono text-sm">{row.default}</td>
              <td className="p-2 text-sm">{row.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* * =========================================
 * Main Page Component
 * =========================================
 */
export default function TooltipBoxDocsPage() {
  const boxApi = [
    {
      prop: "message",
      type: "string",
      default: "-",
      desc: "툴팁에 표시될 메시지입니다.",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      desc: "툴팁이 적용될 대상 요소입니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "래퍼(Wrapper) 요소에 적용할 Tailwind CSS 클래스입니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          TooltipBox
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          모든 요소에 툴팁을 추가할 수 있는 유틸리티 컴포넌트입니다.
          `children`으로 전달된 요소에 마우스를 올리면 툴팁이 표시됩니다.
        </p>
      </section>

      {/* 2. Basic Usage */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Basic Usage
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          텍스트, 버튼, 아이콘 등 어떤 요소든 `TooltipBox`로 감싸서 툴팁을
          추가할 수 있습니다.
        </p>
        <PreviewBox>
          <TooltipBox message="Text Tooltip">
            <span className="underline decoration-dotted cursor-help">
              Hover over me (Text)
            </span>
          </TooltipBox>

          <TooltipBox message="Button Tooltip">
            <button className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600">
              Hover Button
            </button>
          </TooltipBox>

          <TooltipBox message="Icon Tooltip">
            <div className="p-2 bg-gray-100 rounded-full cursor-pointer">
              ℹ️
            </div>
          </TooltipBox>
        </PreviewBox>
        <CodeBlock
          code={`
<TooltipBox message="Text Tooltip">
  <span className="underline decoration-dotted">Hover over me</span>
</TooltipBox>

<TooltipBox message="Button Tooltip">
  <button className="...">Hover Button</button>
</TooltipBox>
          `}
        />
      </section>

      {/* 5. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <ApiTable data={boxApi} />
      </section>
    </main>
  );
}
