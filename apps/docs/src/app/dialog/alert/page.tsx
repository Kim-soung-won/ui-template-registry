/*
 * 목표: 'CustomAlert' 및 'useAlert' 훅을 사용하는
 * 전역 알림(Alert) 시스템의 사용법을 설명하는 문서 페이지(page.tsx)입니다.
 *
 * 이 컴포넌트는 'useAlert()' 훅을 사용해 실제 알림을 띄워야 하므로,
 * 반드시 Client Component ("use client")여야 합니다.
 */
"use client";

import { useState } from "react";
/* (가정) useAlert 훅과 버튼 컴포넌트 import */
import { CustomAlert, useAlert } from "@we/ai-template";
import {
  Button,
  CancelButton,
  ConfirmButton,
  DeleteButton,
  PlaygroundButton,
} from "@we/ai-template";

export default function AlertDocsPage() {
  const { show, hide } = useAlert();

  const [apiLoading, setApiLoading] = useState(false);
  const showBasicAlert = () => {
    show({
      message: "이것은 기본적인 정보 알림입니다.",
      type: "info",
    });
  };

  const showConfirmAlert = () => {
    show({
      message: "정말로 이 항목을 삭제하시겠습니까?",
      type: "warning",
      onConfirm: () => {
        console.log("삭제가 확인되었습니다.");
      },
    });
  };

  // 예제 3: 타입(Type) 알림
  const showErrorAlert = () => {
    show({
      message: "작업에 실패했습니다. (Error Type)",
      type: "error",
    });
  };

  // 예제 4: 커스텀 Children 알림
  const showCustomChildrenAlert = () => {
    show({
      // message 대신 children을 사용
      children: (
        <div className="text-center">
          <h3 className="text-lg font-semibold text-purple-600 dark:text-purple-400">
            커스텀 컴포넌트
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            message prop 대신 ReactNode를 직접 전달할 수 있습니다.
          </p>
        </div>
      ),
    });
  };

  // 예제 5: 비동기 및 로딩 상태
  // 'onConfirm'에서 비동기 작업을 처리하고,
  // 로딩 중일 때 Alert를 다시 띄워(re-show) 상태를 업데이트합니다.
  const handleApiConfirm = () => {
    setApiLoading(true);

    // 1. Alert를 'Loading' 상태로 즉시 다시 띄웁니다.
    show({
      message: "API가 처리 중입니다... 잠시 기다려주세요.",
      type: "info",
      isLoading: true, // '확인' 버튼 비활성화
    });

    // 2. 비동기 작업 시뮬레이션
    setTimeout(() => {
      setApiLoading(false);
      hide(); // 3. 작업 완료 후 Alert를 닫습니다.
      console.log("API 작업 완료");

      // (선택) 작업 완료 후 성공 알림을 다시 띄울 수 있습니다.
      // show({ message: "성공적으로 처리되었습니다!", type: "info" });
    }, 2000);
  };

  const showLoadingExample = () => {
    show({
      message: "2초가 소요되는 비동기 작업을 시작하시겠습니까?",
      isLoading: apiLoading, // 현재 apiLoading이 false이므로 '확인' 활성화
      onConfirm: handleApiConfirm,
    });
  };

  /*
   * =========================================
   * API 명세 데이터
   * =========================================
   */
  const apiData = [
    {
      prop: "message",
      type: "string",
      default: "-",
      desc: "알림 창에 표시될 기본 텍스트 메시지입니다.",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      desc: "'message' 대신 사용할 커스텀 React 컴포넌트입니다.",
    },
    {
      prop: "onConfirm",
      type: "() => void",
      default: "undefined",
      desc: "정의될 경우, '확인' 버튼이 나타나며 클릭 시 이 함수가 실행됩니다.",
    },
    {
      prop: "type",
      type: "'info' | 'warning' | 'error'",
      default: "undefined",
      desc: "알림의 종류를 지정하여 아이콘을 표시합니다.",
    },
    {
      prop: "isLoading",
      type: "boolean",
      default: "false",
      desc: "'onConfirm'이 있을 때 '확인' 버튼을 비활성화(disabled) 시킵니다.",
    },
  ];

  /*
   * =========================================
   * 렌더링
   * =========================================
   */
  return (
    <main className="max-w-4xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Global Alert System
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          `useAlert()` 훅을 사용하여 앱 어디에서나 전역 알림(Alert) 또는
          확인(Confirm) 창을 띄웁니다.
        </p>
      </section>

      {/* 2. Setup (중요!) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          중요: 2단계 설정
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          이 시스템이 작동하려면 두 가지 설정이 필요합니다.
        </p>

        <h3 className="mt-6 text-xl font-semibold">
          1단계: RootLayout에 `<CustomAlert />` 배치
        </h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          알림을 렌더링할 `<CustomAlert />` 컴포넌트를 앱의 최상단 (`RootLayout`
          등)에 **단 한 번** 배치해야 합니다. 이 컴포넌트가 `alertManager`를
          구독(subscribe)합니다.
        </p>
        <CodeBlock
          code={`
// app/layout.tsx
import { CustomAlert } from '@we/ai-template';
import { ThemeProviders } from '...';

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProviders>
          {children}
          
          {/* 👇 알림 컴포넌트를 이곳에 배치합니다. */}
          <CustomAlert />
        </ThemeProviders>
      </body>
    </html>
  );
}
          `}
        />

        <h3 className="mt-6 text-xl font-semibold">
          2단계: 컴포넌트에서 `useAlert` 훅 사용
        </h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          알림을 띄우고 싶은 클라이언트 컴포넌트(`"use client";`) 어디에서나
          `useAlert` 훅을 호출하여 `show` 함수를 사용할 수 있습니다.
        </p>
        <CodeBlock
          code={`
"use client";
import { useAlert } from '@we/ai-template';
import { Button } from '@we/ai-template';

function MyComponent() {
  const { show } = useAlert();

  const handleClick = () => {
    show({
      message: "안녕하세요!",
      type: "info"
    });
  };

  return <Button onClick={handleClick}>알림 띄우기</Button>;
}
          `}
        />
      </section>

      {/* 3. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference: `show(content)`
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `useAlert()` 훅에서 반환된 `show` 함수는 `AlertContent` 타입의 객체
          하나를 인자로 받습니다.
        </p>
        <ApiTable data={apiData} />
      </section>

      {/* 4. Examples */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Usage Examples
        </h2>

        {/* 예제 1: 기본 알림 */}
        <h3 className="mt-6 text-xl font-semibold">1. 기본 알림 (정보)</h3>
        <PreviewBox>
          <Button onClick={showBasicAlert}>기본 알림 띄우기</Button>
        </PreviewBox>
        <CodeBlock
          code={`
const { show } = useAlert();
show({
  message: "이것은 기본적인 정보 알림입니다.",
  type: "info",
});
          `}
        />

        {/* 예제 2: 확인 알림 */}
        <h3 className="mt-8 text-xl font-semibold">2. 확인 알림 (Confirm)</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `onConfirm` 함수를 전달하면 '확인' 버튼이 생성됩니다.
        </p>
        <PreviewBox>
          <DeleteButton onClick={showConfirmAlert}>삭제 확인</DeleteButton>
        </PreviewBox>
        <CodeBlock
          code={`
show({
  message: "정말로 이 항목을 삭제하시겠습니까?",
  type: "warning",
  onConfirm: () => {
    console.log("삭제가 확인되었습니다.");
  },
});
          `}
        />

        {/* 예제 3: 타입 알림 */}
        <h3 className="mt-8 text-xl font-semibold">3. 타입별 알림 (Icon)</h3>
        <PreviewBox>
          <PlaygroundButton
            onClick={() =>
              show({ message: "경고 알림입니다.", type: "warning" })
            }
          >
            경고 (Warning)
          </PlaygroundButton>
          <DeleteButton onClick={showErrorAlert}>에러 (Error)</DeleteButton>
        </PreviewBox>
        <CodeBlock
          code={`
show({ message: "경고 알림입니다.", type: "warning" });
show({ message: "작업에 실패했습니다.", type: "error" });
          `}
        />

        {/* 예제 4: 커스텀 Children */}
        <h3 className="mt-8 text-xl font-semibold">4. 커스텀 Children</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `message` prop 대신 `children` prop으로 React 컴포넌트를 전달할 수
          있습니다.
        </p>
        <PreviewBox>
          <Button color="purple" onClick={showCustomChildrenAlert}>
            커스텀 알림 띄우기
          </Button>
        </PreviewBox>
        <CodeBlock
          code={`
show({
  children: (
    <div className="text-purple-500">
      <h3>커스텀 타이틀</h3>
      <p>ReactNode를 자유롭게 구성하세요.</p>
    </div>
  ),
});
          `}
        />

        {/* 예제 5: 로딩 상태 */}
        <h3 className="mt-8 text-xl font-semibold">5. 비동기 및 로딩 상태</h3>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `onConfirm`에서 비동기 작업을 처리할 때, `show`를 다시 호출하여
          `isLoading` 상태를 업데이트할 수 있습니다.
        </p>
        <PreviewBox>
          <ConfirmButton onClick={showLoadingExample} disabled={apiLoading}>
            {apiLoading ? "처리 중..." : "비동기 작업 시작"}
          </ConfirmButton>
        </PreviewBox>
        <CodeBlock
          code={`
const [apiLoading, setApiLoading] = useState(false);

// '확인' 버튼 클릭 시 실행될 함수
const handleApiConfirm = () => {
  setApiLoading(true);

  // 1. 알림을 '로딩 중' 상태로 다시 띄움
  show({
    message: "API가 처리 중입니다... 잠시 기다려주세요.",
    type: "info",
    isLoading: true, // '확인' 버튼 비활성화
  });

  // 2. 비동기 작업 시뮬레이션
  setTimeout(() => {
    setApiLoading(false);
    hide(); // 3. 작업 완료 후 알림 닫기
  }, 2000);
};

// 최초 알림 띄우기
show({
  message: "2초가 소요되는 비동기 작업을 시작하시겠습니까?",
  isLoading: apiLoading, // (false)
  onConfirm: handleApiConfirm,
});
          `}
        />
      </section>
    </main>
  );
}

/*
 * =========================================
 * 헬퍼 컴포넌트 (실제로는 별도 파일로 분리)
 * =========================================
 */
// (참고: 이 컴포넌트들은 실제로는 'docs-helpers.tsx' 같은
// 별도 파일에 있어야 하며, 여기서는 예시로 포함합니다.)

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
