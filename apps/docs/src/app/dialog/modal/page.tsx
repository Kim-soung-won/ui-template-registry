"use client";

import { useEffect, useState } from "react";
/* * (가정) Dialog 컴포넌트들을 라이브러리에서 가져옵니다.
 * 이 경로는 실제 프로젝트 구조에 맞게 수정해주세요.
 */
import {
  NoTitleDialog,
  Button,
  ConfirmButton,
  CancelButton,
  Dialog,
} from "@we/ai-template";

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
  /* 버튼들이 나열될 수 있도록 flex와 gap을 추가합니다. */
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
export default function DialogDocsPage() {
  // 예제별 모달 상태 관리
  const [isBasicOpen, setIsBasicOpen] = useState(false);
  const [isFooterOpen, setIsFooterOpen] = useState(false);
  const [isNoTitleOpen, setIsNoTitleOpen] = useState(false);
  const [isSizedOpen, setIsSizedOpen] = useState(false);

  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  // API 테이블 데이터
  const dialogBaseApi = [
    {
      prop: "onClose",
      type: "() => void",
      default: "Required",
      desc: "모달을 닫는 함수입니다. (오버레이 클릭, 닫기 버튼)",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "Required",
      desc: "모달의 본문(body)에 표시될 내용입니다.",
    },
    {
      prop: "size",
      type: "number",
      default: "6",
      desc: "모달의 col-span 크기를 1~12 사이로 지정합니다. (Grid 시스템 기준)",
    },
  ];

  const dialogApi = [
    {
      prop: "title",
      type: "React.ReactNode",
      default: "-",
      desc: "모달 헤더에 표시될 제목입니다.",
    },
    {
      prop: "footer",
      type: "React.ReactNode",
      default: "-",
      desc: "모달 푸터에 표시될 내용입니다. (예: 버튼 그룹)",
    },
  ];

  return (
    <main className="max-w-4xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Dialog (Modal)
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          사용자의 주의를 집중시키기 위해 오버레이 위에 표시되는 모달
          컴포넌트입니다. `DialogBase`를 기반으로 합니다.
        </p>
      </section>

      {/* 2. Dialog (Standard) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Standard Dialog
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `title`, `children`, `footer` prop을 사용하여 표준적인 모달 UI를
          구성합니다.
        </p>

        {/* Example 1: Basic Dialog */}
        <h3 className="mt-6 text-xl font-semibold">Basic Dialog</h3>
        <PreviewBox>
          <Button color="blue" onClick={() => setIsBasicOpen(true)}>
            Open Basic Dialog
          </Button>
        </PreviewBox>
        <Dialog
          open={isBasicOpen}
          title="Basic Dialog"
          onClose={() => setIsBasicOpen(false)}
          size={6}
        >
          <p>
            이것은 `children` 영역에 표시되는 모달의 본문입니다. `title`과
            `children`만으로 구성된 기본 형태입니다.
          </p>
          <p className="mt-2">
            오버레이를 클릭하거나 'X' 버튼을 눌러 닫으세요.
          </p>
        </Dialog>
        <CodeBlock
          code={`
// 1. 상태(State) 정의
const [isBasicOpen, setIsBasicOpen] = useState(false);

// 2. 버튼과 모달 연결
<Button onClick={() => setIsBasicOpen(true)}>
  Open Basic Dialog
</Button>

{isBasicOpen && (
  <Dialog
    title="Basic Dialog"
    onClose={() => setIsBasicOpen(false)}
    size={6}
  >
    <p>모달의 본문 내용입니다.</p>
  </Dialog>
)}
`}
        />

        {/* Example 2: Dialog with Footer */}
        <h3 className="mt-8 text-xl font-semibold">Dialog with Footer</h3>
        <PreviewBox>
          <Button color="green" onClick={() => setIsFooterOpen(true)}>
            Open Footer Dialog
          </Button>
        </PreviewBox>
        <Dialog
          open={isFooterOpen}
          title="Confirm Action"
          onClose={() => setIsFooterOpen(false)}
          size={6}
        >
          <p>
            `footer` prop에 React 노드(주로 버튼)를 전달하여 하단에 액션 영역을
            구성할 수 있습니다.
          </p>
        </Dialog>
        <CodeBlock
          code={`
const [isFooterOpen, setIsFooterOpen] = useState(false);

{isFooterOpen && (
  <Dialog
    title="Confirm Action"
    onClose={() => setIsFooterOpen(false)}
    footer={
      <div className="flex justify-end gap-2">
        <CancelButton onClick={() => setIsFooterOpen(false)}>
          Cancel
        </CancelButton>
        <ConfirmButton onClick={() => setIsFooterOpen(false)}>
          Confirm
        </ConfirmButton>
      </div>
    }
  >
    <p>...본문 내용...</p>
  </Dialog>
)}
`}
        />
      </section>

      {/* 3. NoTitleDialog */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          NoTitle Dialog
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `title`과 `footer`가 없는, 본문 내용과 닫기 버튼만으로 구성된 간결한
          모달입니다. 'Escape' 키로 닫기를 지원합니다.
        </p>
        <PreviewBox>
          <Button color="purple" onClick={() => setIsNoTitleOpen(true)}>
            Open NoTitle Dialog
          </Button>
        </PreviewBox>
        <NoTitleDialog
          open={isNoTitleOpen}
          onClose={() => setIsNoTitleOpen(false)}
          size={4}
        >
          <div className="p-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-slate-200">
              Simple Content
            </h3>
            <p className="mt-2">
              이 모달은 헤더나 푸터 영역이 없습니다. 'Escape' 키를 누르거나
              오른쪽 상단의 'X' 버튼을 눌러 닫을 수 있습니다.
            </p>
          </div>
        </NoTitleDialog>
        <CodeBlock
          code={`
const [isNoTitleOpen, setIsNoTitleOpen] = useState(false);

{isNoTitleOpen && (
  <NoTitleDialog
    onClose={() => setIsNoTitleOpen(false)}
    size={4}
  >
    <div className="p-4">
      <h3 className="text-lg font-semibold">Simple Content</h3>
      <p>...본문 내용...</p>
    </div>
  </NoTitleDialog>
)}
`}
        />
      </section>

      {/* 4. Sizing */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Sizing (size prop)
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `size` prop (1~12)을 조절하여 모달의 너비를 제어할 수 있습니다.
        </p>
        <PreviewBox>
          <Button color="gray" onClick={() => setIsSizedOpen(true)}>
            Open Wide Dialog (size=8)
          </Button>
        </PreviewBox>
        <Dialog
          open={isSizedOpen}
          title="Wide Dialog (size=8)"
          onClose={() => setIsSizedOpen(false)}
          size={8}
        >
          <p>
            이 모달은 `size` prop을 `8` (12컬럼 중 8)로 설정하여 기본값(`6`)보다
            넓게 표시됩니다.
          </p>
        </Dialog>
        <CodeBlock
          code={`
<Dialog
  title="Wide Dialog"
  onClose={() => ...}
  size={8}
>
  ...
</Dialog>
`}
        />
      </section>

      {/* 5. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          두 컴포넌트 모두 `DialogBaseProps`를 상속받습니다.
        </p>
        <h3 className="mt-6 text-xl font-semibold">DialogBaseProps (공통)</h3>
        <ApiTable data={dialogBaseApi} />

        <h3 className="mt-8 text-xl font-semibold">Dialog (추가 Props)</h3>
        <ApiTable data={dialogApi} />

        <h3 className="mt-8 text-xl font-semibold">
          NoTitleDialog (추가 Props)
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          `NoTitleDialog`는 `DialogBaseProps` 외에 별도 props가 없습니다.
        </p>
      </section>
    </main>
  );
}
