import { TooltipBadge } from "@we/ai-template";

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
    <div className="flex flex-wrap items-center gap-3 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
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
export default function TooltipBadgeDocsPage() {
  const badgeApi = [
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
      desc: "뱃지 내부에 표시될 콘텐츠입니다.",
    },
    {
      prop: "color",
      type: "BadgeProps['color']",
      default: "'common'",
      desc: "뱃지의 색상 테마입니다.",
    },
    {
      prop: "size",
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      desc: "뱃지의 크기입니다.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      desc: "뱃지 비활성화 여부입니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "추가적인 Tailwind CSS 클래스입니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          TooltipBadge
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          툴팁 메시지를 포함하는 Badge 컴포넌트의 변형입니다.
        </p>
      </section>

      {/* 2. Basic Usage */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Basic Usage
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `message` prop을 사용하여 툴팁 내용을 정의합니다.
        </p>
        <PreviewBox>
          <TooltipBadge message="This is a tooltip">Hover me</TooltipBadge>
        </PreviewBox>
        <CodeBlock
          code={`
<TooltipBadge message="This is a tooltip">Hover me</TooltipBadge>
          `}
        />
      </section>

      {/* 3. Color Variants */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Color Variants
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `Badge`의 모든 색상 변형을 상속받습니다.
        </p>
        <PreviewBox>
          <TooltipBadge color="green" message="Success info">
            Success
          </TooltipBadge>
          <TooltipBadge color="red" message="Error details">
            Error
          </TooltipBadge>
          <TooltipBadge color="blue" message="Additional info">
            Info
          </TooltipBadge>
        </PreviewBox>
        <CodeBlock
          code={`
<TooltipBadge color="green" message="Success info">Success</TooltipBadge>
<TooltipBadge color="red" message="Error details">Error</TooltipBadge>
<TooltipBadge color="blue" message="Additional info">Info</TooltipBadge>
          `}
        />
      </section>

      {/* 4. Size Variants */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Size Variants
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          표준 뱃지 크기를 지원합니다.
        </p>
        <PreviewBox>
          <TooltipBadge size="sm" message="Small tooltip">
            Small
          </TooltipBadge>
          <TooltipBadge size="md" message="Medium tooltip">
            Medium
          </TooltipBadge>
          <TooltipBadge size="lg" message="Large tooltip">
            Large
          </TooltipBadge>
        </PreviewBox>
        <CodeBlock
          code={`
<TooltipBadge size="sm" message="Small tooltip">Small</TooltipBadge>
<TooltipBadge size="md" message="Medium tooltip">Medium</TooltipBadge>
<TooltipBadge size="lg" message="Large tooltip">Large</TooltipBadge>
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
