/**
 * 목표: 'PageLoadingSpinner' 컴포넌트의 사용법을 설명하는 문서 페이지입니다.
 * 에러 수정: 별칭(Alias) 경로 문제 해결을 위해 상대 경로(Relative Path)를 사용합니다.
 */
"use client";

import { PageLoadingSpinner } from "@we/ai-template";
import { ApiTable, CodeBlock, PreviewBox } from "../../../components/docs";

export default function PageLoadingDocsPage() {
  const apiData = [
    {
      prop: "message",
      type: "string",
      default: "undefined",
      desc: "로딩 아이콘 하단에 표시될 안내 메시지입니다.",
    },
    {
      prop: "style",
      type: "CSSProperties",
      default: "{}",
      desc: "컨테이너에 적용할 인라인 스타일입니다. 높이나 색상을 커스텀할 때 사용합니다.",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto p-4 md:p-8">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Page Loading Spinner
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          데이터를 불러오거나 페이지 전환 시 사용자에게 진행 상태를 알리는
          스피너 컴포넌트입니다.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Basic Usage
        </h2>
        <PreviewBox>
          <div className="w-full h-40 bg-slate-50 dark:bg-slate-900/50 rounded-lg flex items-center justify-center">
            <PageLoadingSpinner />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
import { PageLoadingSpinner } from "@/components/PageLoadingSpinner";

function LoadingView() {
  return <PageLoadingSpinner />;
}
          `}
        />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          With Message
        </h2>
        <PreviewBox>
          <div className="w-full h-48 bg-slate-50 dark:bg-slate-900/50 rounded-lg flex items-center justify-center">
            <PageLoadingSpinner message="데이터를 분석하고 있습니다..." />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
<PageLoadingSpinner message="데이터를 분석하고 있습니다..." />
          `}
        />
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <ApiTable data={apiData} />
      </section>
    </main>
  );
}
