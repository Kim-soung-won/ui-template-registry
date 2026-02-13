"use client";

import { HoverExpandableBadgeList } from "@we/ai-template";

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
    <div className="flex flex-col gap-3 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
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
export default function HoverExpandableBadgeListDocsPage() {
  const badgeApi = [
    {
      prop: "list",
      type: "(string | BadgeItem)[]",
      default: "[]",
      desc: "뱃지로 표시할 항목 목록입니다.",
    },
    {
      prop: "maxHeight",
      type: "string",
      default: "'max-h-12'",
      desc: "오버플로우 전 최대 높이를 지정하는 Tailwind CSS 클래스입니다.",
    },
    {
      prop: "badgeClassName",
      type: "string",
      default: "'...indigo-100...'",
      desc: "뱃지 스타일링을 위한 Tailwind CSS 클래스입니다.",
    },
  ];

  const simpleList = [
    "React",
    "Vue",
    "Angular",
    "Svelte",
    "Next.js",
    "Nuxt",
    "Gatsby",
    "Remix",
    "Astro",
    "Solid",
    "Qwik",
    "Ember",
    "Preact",
    "Alpine",
    "Lit",
  ];

  const objectList = [
    { name: "Frontend", type: "category" },
    { name: "Backend", type: "category" },
    { name: "DevOps", type: "category" },
    { name: "Mobile", type: "category" },
    { name: "AI/ML", type: "category" },
    { name: "Data Science", type: "category" },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          HoverExpandableBadgeList
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          넘치는 항목을 자동으로 숨기고 호버 시 전체를 보여주는 반응형 뱃지
          목록입니다.
        </p>
      </section>

      {/* 2. Basic Usage */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Basic Usage
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          문자열 배열을 `list` prop에 전달하세요. 컨테이너에 맞는 항목 수를
          자동으로 계산합니다.
        </p>
        <PreviewBox>
          <div className="w-full max-w-sm border border-dashed border-gray-300 p-2 rounded">
            <p className="text-xs text-slate-500 mb-2">
              Restricted Width Container
            </p>
            <HoverExpandableBadgeList list={simpleList} />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
const list = ["React", "Vue", ...];

<div className="w-full max-w-sm">
  <HoverExpandableBadgeList list={list} />
</div>
          `}
        />
      </section>

      {/* 3. Object List */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Object items
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          객체 배열도 전달할 수 있습니다. 표시는 `name` 속성을 사용합니다.
        </p>
        <PreviewBox>
          <div className="w-full max-w-xs border border-dashed border-gray-300 p-2 rounded">
            <HoverExpandableBadgeList list={objectList} />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
const objectList = [{ name: "Frontend" }, { name: "Backend" }, ...];

<HoverExpandableBadgeList list={objectList} />
          `}
        />
      </section>

      {/* 4. Custom Styling */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Custom Styling
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `badgeClassName`을 사용하여 뱃지 모양을 사용자 정의하세요.
        </p>
        <PreviewBox>
          <div className="w-full max-w-sm border border-dashed border-gray-300 p-2 rounded">
            <HoverExpandableBadgeList
              list={simpleList}
              badgeClassName="px-2 py-1 bg-pink-100 text-pink-800 text-xs rounded-full border border-pink-200"
            />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
<HoverExpandableBadgeList 
  list={simpleList} 
  badgeClassName="px-2 py-1 bg-pink-100 text-pink-800 text-xs rounded-full border border-pink-200" 
/>
          `}
        />
      </section>

      {/* 5. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <ApiTable data={badgeApi} />
      </section>
    </main>
  );
}
