/*
 * 목표: Grid 및 GridItem 컴포넌트의 사용법을 설명하는
 * Tailwind CSS 기반의 문서 페이지(page.tsx)를 작성합니다.
 */

/* * (가정) Grid 컴포넌트들을 라이브러리에서 가져옵니다.
 * 이 경로는 실제 프로젝트 구조에 맞게 수정해주세요.
 */
import { Grid, GridItem } from "@we/ai-template";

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
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
      {children}
    </div>
  );
}

/** GridItem 내부에 들어갈 데모용 박스 스타일 */
const DemoBox = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-slate-200 dark:bg-slate-700 p-4 rounded-md text-center text-sm font-medium text-slate-700 dark:text-slate-300">
    {children}
  </div>
);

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
export default function GridDocsPage() {
  const gridApi = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      desc: "GridItem 컴포넌트들을 자식으로 받습니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "Grid 컨테이너에 추가할 CSS 클래스입니다.",
    },
  ];

  const gridItemApi = [
    {
      prop: "colSpan",
      type: "number",
      default: "Required",
      desc: "12개 중 몇 개의 컬럼을 차지할지 (1-12) 설정합니다.",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      desc: "GridItem 내부에 표시될 내용입니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "GridItem에 추가할 CSS 클래스입니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Grid
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          12컬럼 기반의 반응형 그리드 시스템을 제공합니다. 컴포넌트는 자체
          CSS(`.custom-grid`)를 사용합니다.
        </p>
      </section>

      {/* 2. API Section */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Grid API
        </h2>
        <ApiTable data={gridApi} />
      </section>

      <section className="mt-8">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          GridItem API
        </h2>
        <ApiTable data={gridItemApi} />
      </section>

      {/* 3. Examples Section */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Usage Examples
        </h2>

        {/* Example 1: 3 Columns (4+4+4) */}
        <h3 className="mt-6 text-xl font-semibold">
          Equal Columns (4 + 4 + 4)
        </h3>
        <PreviewBox>
          <Grid>
            <GridItem colSpan={4}>
              <DemoBox>colSpan={4}</DemoBox>
            </GridItem>
            <GridItem colSpan={4}>
              <DemoBox>colSpan={4}</DemoBox>
            </GridItem>
            <GridItem colSpan={4}>
              <DemoBox>colSpan={4}</DemoBox>
            </GridItem>
          </Grid>
        </PreviewBox>
        <CodeBlock
          code={`
<Grid>
  <GridItem colSpan={4}>...</GridItem>
  <GridItem colSpan={4}>...</GridItem>
  <GridItem colSpan={4}>...</GridItem>
</Grid>
          `}
        />

        {/* Example 2: Asymmetrical Columns (8+4) */}
        <h3 className="mt-8 text-xl font-semibold">
          Asymmetrical Columns (8 + 4)
        </h3>
        <PreviewBox>
          <Grid>
            <GridItem colSpan={8}>
              <DemoBox>colSpan={8}</DemoBox>
            </GridItem>
            <GridItem colSpan={4}>
              <DemoBox>colSpan={4}</DemoBox>
            </GridItem>
          </Grid>
        </PreviewBox>
        <CodeBlock
          code={`
<Grid>
  <GridItem colSpan={8}>...</GridItem>
  <GridItem colSpan={4}>...</GridItem>
</Grid>
          `}
        />

        {/* Example 3: Full Width (12) */}
        <h3 className="mt-8 text-xl font-semibold">Full Width (12)</h3>
        <PreviewBox>
          <Grid>
            <GridItem colSpan={12}>
              <DemoBox>colSpan={12}</DemoBox>
            </GridItem>
          </Grid>
        </PreviewBox>
        <CodeBlock
          code={`
<Grid>
  <GridItem colSpan={12}>...</GridItem>
</Grid>
          `}
        />

        {/* Example 4: Nested Grid */}
        <h3 className="mt-8 text-xl font-semibold">Nested Grid</h3>
        <PreviewBox>
          <Grid>
            <GridItem colSpan={8}>
              <DemoBox>
                colSpan={8} (Outer)
                <Grid className="mt-4">
                  <GridItem colSpan={6}>
                    <DemoBox>colSpan={6} (Inner)</DemoBox>
                  </GridItem>
                  <GridItem colSpan={6}>
                    <DemoBox>colSpan={6} (Inner)</DemoBox>
                  </GridItem>
                </Grid>
              </DemoBox>
            </GridItem>
            <GridItem colSpan={4}>
              <DemoBox>colSpan={4} (Outer)</DemoBox>
            </GridItem>
          </Grid>
        </PreviewBox>
        <CodeBlock
          code={`
<Grid>
  <GridItem colSpan={8}>
    ...
    <Grid> {/* Grid는 중첩(nested) 사용이 가능합니다. */}
      <GridItem colSpan={6}>...</GridItem>
      <GridItem colSpan={6}>...</GridItem>
    </Grid>
  </GridItem>
  <GridItem colSpan={4}>...</GridItem>
</Grid>
          `}
        />
      </section>
    </main>
  );
}
