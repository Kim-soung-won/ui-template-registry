import { OutLineCard } from "@we/ai-template";

function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-slate-800 dark:bg-slate-900 text-white p-4 rounded-lg overflow-x-auto text-sm mt-4">
      <code>{code.trim()}</code>
    </pre>
  );
}

/** 시각적 예시를 감싸는 테두리 박스 (flex-wrap 적용) */
function PreviewBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-4 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
      {children}
    </div>
  );
}

/** Prop API를 보여주기 위한 간단한 테이블 */
function ApiTable({
  data,
}: {
  data: { prop: string; type: string; default: string; desc: string }[];
}) {
  return (
    <div className="overflow-x-auto mt-6">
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
export default function OutLineCardDocsPage() {
  // CSS에 정의된 모든 색상 변형
  const colors: (
    | "slate"
    | "gray"
    | "red"
    | "yellow"
    | "green"
    | "blue"
    | "indigo"
    | "purple"
    | "pink"
    | "cyan"
  )[] = [
    "slate",
    "gray",
    "red",
    "yellow",
    "green",
    "blue",
    "indigo",
    "purple",
    "pink",
    "cyan",
  ];

  const cardApi = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "Required",
      desc: "카드 내부에 표시될 내용입니다.",
    },
    {
      prop: "color",
      type: "slate | gray | red | ... | cyan",
      default: "'gray' (CSS 기본값)",
      desc: "카드의 색상 테마를 지정합니다. prop이 없으면 'gray' 테마가 적용됩니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "카드 컨테이너에 추가할 CSS 클래스입니다.",
    },
    {
      prop: "style",
      type: "React.CSSProperties",
      default: "{}",
      desc: "카드 컨테이너에 적용할 인라인 스타일입니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          OutLine Card
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          컨텐츠를 시각적으로 그룹화하는 데 사용되는 테두리 스타일의 카드
          컴포넌트입니다. `color` prop을 통해 다양한 색상 테마를 지원합니다.
        </p>
      </section>

      {/* 2. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <ApiTable data={cardApi} />
      </section>

      {/* 3. Usage Examples */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Usage Examples
        </h2>

        {/* Example 1: Basic Usage (Default Color) */}
        <h3 className="mt-6 text-xl font-semibold">Default Usage (Gray)</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `color` prop을 전달하지 않으면 CSS에 정의된 기본 'gray' 테마가
          적용됩니다.
        </p>
        <PreviewBox>
          <OutLineCard>
            <p>This is the default outline card.</p>
          </OutLineCard>
        </PreviewBox>
        <CodeBlock
          code={`
<OutLineCard>
  <p>This is the default outline card.</p>
</OutLineCard>
          `}
        />

        {/* Example 2: Color Variants */}
        <h3 className="mt-8 text-xl font-semibold">Color Variants</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `color` prop을 사용하여 미리 정의된 10가지 색상 테마를 적용할 수
          있습니다.
        </p>
        <PreviewBox>
          {colors.map((colorName) => (
            <OutLineCard key={colorName} color={colorName}>
              <span className="font-medium capitalize">{colorName}</span>
            </OutLineCard>
          ))}
        </PreviewBox>
        <CodeBlock
          code={`
<OutLineCard color="blue">Blue Card</OutLineCard>
<OutLineCard color="red">Red Card</OutLineCard>
<OutLineCard color="green">Green Card</OutLineCard>
{/* ...etc for all 10 colors */}
          `}
        />

        {/* Example 3: With Complex Content */}
        <h3 className="mt-8 text-xl font-semibold">With Complex Content</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `OutLineCard`는 일반 `div`처럼 작동하며 내부에 복잡한 JSX 구조를
          포함할 수 있습니다.
        </p>
        <PreviewBox>
          <OutLineCard color="indigo" className="w-full md:w-2/3">
            <h4 className="text-lg font-semibold text-indigo-800 dark:text-indigo-200">
              A Complex Card Title
            </h4>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
              이 카드는 `color="indigo"` prop과 추가적인 `className="w-full
              md:w-2/3"`을 적용받았습니다.
            </p>
            <button className="mt-4 px-3 py-1 bg-indigo-500 text-white rounded text-sm hover:bg-indigo-600">
              Click Me
            </button>
          </OutLineCard>
        </PreviewBox>
        <CodeBlock
          code={`
<OutLineCard color="indigo" className="w-full md:w-2/3">
  <h4 className="text-lg font-semibold ...">
    A Complex Card Title
  </h4>
  <p className="mt-2 text-sm ...">
    Card content goes here...
  </p>
  <button>Click Me</button>
</OutLineCard>
          `}
        />
      </section>
    </main>
  );
}
