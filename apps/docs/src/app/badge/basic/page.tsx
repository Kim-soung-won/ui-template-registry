import { Badge } from "@we/ai-template";
import type { BadgeProps } from "@we/ai-template"; // (타입 import 가정)

/* * =========================================
 * Helper Components (문서 페이지용)
 * =========================================
 */

/** 예시 코드를 보여주기 위한 간단한 코드 블록 컴포넌트 */
function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-slate-800 dark:bg-slate-900 text-white p-4 rounded-lg overflow-x-auto text-sm mt-2">
      <code>{code.trim()}</code>
    </pre>
  );
}

/** 시각적 예시를 감싸는 테두리 박스 */
function PreviewBox({ children }: { children: React.ReactNode }) {
  /* 뱃지들이 여러 줄로 나열될 수 있도록 flex-wrap과 gap을 추가합니다. */
  return (
    <div className="flex flex-wrap items-center gap-3 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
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
export default function BadgeDocsPage() {
  // Badge 컴포넌트에서 사용 가능한 색상 목록
  const colors: BadgeProps["color"][] = [
    "common",
    "gray",
    "black",
    "red",
    "orange",
    "green",
    "blue",
    "purple",
    "pink",
    "aqua",
  ];

  const badgeApi = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      desc: "뱃지 내부에 표시될 텍스트 또는 아이콘입니다.",
    },
    {
      prop: "color",
      type: "green | purple | ... | pink",
      default: "'common' (CSS 기본값)",
      desc: "뱃지의 사전 정의된 색상 테마를 지정합니다.",
    },
    /* [수정] 'size' prop을 API 테이블 데이터에 추가 */
    {
      prop: "size",
      type: "'sm' | 'md' | 'lg'",
      default: "'md'",
      desc: "뱃지의 크기를 지정합니다. (small, medium, large)",
    },
    /* */
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      desc: "뱃지를 비활성화하고 투명도를 적용합니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "추가적인 Tailwind CSS 클래스를 뱃지에 전달합니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Badge
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          상태, 카테고리 또는 키워드를 강조 표시하는 데 사용되는 작은 라벨
          컴포넌트입니다.
        </p>
      </section>

      {/* 2. Color Variants */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Color Variants
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `color` prop을 사용하여 10가지 사전 정의된 색상 테마를 적용할 수
          있습니다. `color` prop을 생략하면 'common' (회색 계열)이 적용됩니다.
        </p>
        <PreviewBox>
          {colors.map((color) => (
            <Badge key={color} color={color}>
              {color?.charAt(0).toUpperCase() + color?.slice(1)}
            </Badge>
          ))}
        </PreviewBox>
        <CodeBlock
          code={`
<Badge color="green">Success</Badge>
<Badge color="purple">Feature</Badge>
<Badge color="blue">Info</Badge>
<Badge color="red">Error</Badge>
<Badge color="orange">Warning</Badge>
<Badge color="common">Default</Badge>
<Badge color="aqua">New</Badge>
<Badge color="gray">Archived</Badge>
<Badge color="black">Admin</Badge>
<Badge color="pink">Experimental</Badge>
          `}
        />
      </section>

      {/* [추가] 3. Size Variants 섹션 */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Size Variants
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `size` prop을 사용하여 뱃지의 크기를 조절할 수 있습니다. 기본값은 'md'
          입니다.
        </p>
        <PreviewBox>
          <Badge color="blue" size="sm">
            Small
          </Badge>
          <Badge color="blue" size="md">
            Medium (Default)
          </Badge>
          <Badge color="blue" size="lg">
            Large
          </Badge>
        </PreviewBox>
        <CodeBlock
          code={`
<Badge color="blue" size="sm">Small</Badge>
<Badge color="blue" size="md">Medium (Default)</Badge>
<Badge color="blue" size="lg">Large</Badge>
          `}
        />
      </section>
      {/* */}

      {/* 4. Disabled State (주석 번호 수정) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Disabled State
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `disabled` prop을 `true`로 설정하여 뱃지를 비활성화된 상태로 표시할 수
          있습니다.
        </p>
        <PreviewBox>
          <Badge color="blue" disabled>
            Blue Disabled
          </Badge>
          <Badge color="red" disabled>
            Red Disabled
          </Badge>
          <Badge color="green" disabled>
            Green Disabled
          </Badge>
        </PreviewBox>
        <CodeBlock
          code={`
<Badge color="blue" disabled>Blue Disabled</Badge>
<Badge color="red" disabled>Red Disabled</Badge>
          `}
        />
      </section>

      {/* 5. Customizing with className (주석 번호 수정) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Customization
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `className` prop을 사용하여 Tailwind 유틸리티 클래스(예: 폰트 크기,
          굵기)를 추가로 적용할 수 있습니다.
        </p>
        <PreviewBox>
          <Badge color="green" className="text-base font-semibold">
            Large & Bold
          </Badge>
          <Badge color="purple" className="italic">
            Italic
          </Badge>
          <Badge color="blue" className="uppercase tracking-widest">
            Uppercase
          </Badge>
        </PreviewBox>
        <CodeBlock
          code={`
<Badge color="green" className="text-base font-semibold">
  Large & Bold
</Badge>
<Badge color="purple" className="italic">
  Italic
</Badge>
          `}
        />
      </section>

      {/* 6. API Reference (주석 번호 수정) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <ApiTable data={badgeApi} />
      </section>
    </main>
  );
}
