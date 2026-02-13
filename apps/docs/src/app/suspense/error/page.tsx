/**
 * 목표: 새롭게 개편된 인라인 형태의 'ErrorSuspense' 컴포넌트 사용법을 안내합니다.
 */
"use client";

import React, { useState } from "react";
import { ApiTable, PreviewBox, CodeBlock } from "../../../components/docs";
import { ErrorSuspense } from "@we/ai-template";

export default function ErrorShowcasePage() {
  const [retryCount, setRetryCount] = useState(0);

  const handleRetry = () => {
    setRetryCount((prev) => prev + 1);
    alert(`재시도 버튼 클릭됨! (횟수: ${retryCount + 1})`);
  };

  const apiData = [
    {
      prop: "message",
      type: "string",
      default: "Required",
      desc: "표시할 에러 메시지입니다.",
    },
    {
      prop: "title",
      type: "string",
      default: "undefined",
      desc: "메시지 상단에 강조될 제목입니다.",
    },
    {
      prop: "onRetry",
      type: "() => void",
      default: "undefined",
      desc: "제공 시 작고 간결한 '다시 시도' 버튼이 나타납니다.",
    },
    {
      prop: "style",
      type: "CSSProperties",
      default: "undefined",
      desc: "컨테이너에 적용할 인라인 스타일입니다.",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto p-4 md:p-8">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Error Suspense
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          오류 상황을 우아하게 처리하기 위한 컴포넌트입니다.
        </p>
      </section>

      {/* 1. Basic Usage */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Basic Usage
        </h2>
        <PreviewBox>
          <div className="w-full bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800 p-8 flex flex-col gap-6">
            <ErrorSuspense />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
<ErrorSuspense />
          `}
        />
      </section>

      {/* 2. With Retry & Message */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          With Retry & Message
        </h2>
        <PreviewBox>
          <div className="w-full bg-white dark:bg-slate-900/50 rounded-lg border border-slate-200 dark:border-slate-800 p-8 flex items-center justify-center">
            <ErrorSuspense
              title="데이터를 불러오지 못했습니다"
              message="네트워크 연결 상태를 확인하거나 잠시 후 다시 시도해주세요."
              onRetry={handleRetry}
              retryLabel="다시 불러오기"
            />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
<ErrorSuspense 
  title="데이터를 불러오지 못했습니다" 
  message="네트워크 연결 상태를 확인하거나 잠시 후 다시 시도해주세요." 
  onRetry={handleRetry}
  retryLabel="다시 불러오기"
/>
          `}
        />
      </section>

      {/* 3. Custom Style */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Custom Style
        </h2>
        <PreviewBox>
          <div className="w-full h-64 bg-slate-50 dark:bg-slate-900/50 rounded-lg flex items-center justify-center">
            <ErrorSuspense
              title="시스템 오류"
              message="치명적인 오류가 발생했습니다."
              style={{
                backgroundColor: "#fee2e2", // red-100
                borderRadius: "1rem",
                width: "80%",
                padding: "2rem",
              }}
            />
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
<ErrorSuspense 
  title="시스템 오류" 
  message="치명적인 오류가 발생했습니다." 
  style={{ 
    backgroundColor: "#fee2e2", 
    borderRadius: "1rem", 
    width: "80%", // responsive width
    padding: "2rem" 
  }}
/>
          `}
        />
      </section>

      {/* API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <ApiTable data={apiData} />
      </section>
    </main>
  );
}
