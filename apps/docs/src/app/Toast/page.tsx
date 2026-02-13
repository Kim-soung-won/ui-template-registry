"use client";

import { useToast } from "@we/ai-template";
import { useEffect, useState } from "react";
// @we/ai-template 대신 현재 환경에 맞춰 ToastSystem에서 직접 import 합니다.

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
    <div className="flex flex-wrap items-center gap-3 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
      {children}
    </div>
  );
}

/** 단순 버튼 컴포넌트 (DemoControls에서 사용하던 스타일을 따름) */
const Button: React.FC<{
  color: string;
  onClick: () => void;
  children: React.ReactNode;
}> = ({ color, onClick, children }) => {
  const baseClasses =
    "font-semibold py-2 px-4 rounded-xl shadow-md transition transform hover:scale-[1.02] active:scale-[0.98] text-white";

  const colorClasses: Record<string, string> = {
    green: "bg-green-500 hover:bg-green-600",
    red: "bg-red-500 hover:bg-red-600",
    yellow: "bg-amber-500 hover:bg-amber-600",
    blue: "bg-blue-500 hover:bg-blue-600",
    purple: "bg-purple-500 hover:bg-purple-600",
    gray: "bg-slate-500 hover:bg-slate-600",
    slate: "bg-slate-500 hover:bg-slate-600",
  };

  return (
    <button
      className={`${baseClasses} ${colorClasses[color]}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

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
export default function ToastDocsPage() {
  const toast = useToast();
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  // API 테이블 데이터
  const toastHookApi = [
    {
      prop: "success",
      type: "(message: string, duration?: number) => void",
      default: "duration: 3000",
      desc: "성공 메시지를 표시합니다. (자동 해제)",
    },
    {
      prop: "error",
      type: "(message: string, duration?: number) => void",
      default: "duration: 3000",
      desc: "에러 메시지를 표시합니다. (자동 해제)",
    },
    {
      prop: "warning",
      type: "(message: string, duration?: number) => void",
      default: "duration: 3000",
      desc: "경고 메시지를 표시합니다. (자동 해제)",
    },
    {
      prop: "info",
      type: "(message: string, duration?: number) => void",
      default: "duration: 3000",
      desc: "정보 메시지를 표시합니다. (자동 해제)",
    },
    {
      prop: "loading",
      type: "(message: string) => string",
      default: "N/A",
      desc: "로딩 상태를 표시하며, 토스트의 ID(string)를 반환합니다. 이 토스트는 자동으로 해제되지 않습니다.",
    },
    {
      prop: "dismissToast",
      type: "(id: string) => void",
      default: "N/A",
      desc: "로딩 토스트 ID를 인자로 받아 수동으로 해제합니다. 자동 해제 토스트에도 사용할 수 있습니다.",
    },
    {
      prop: "showToast",
      type: "(type: ToastType, message: string, duration?: number) => string | void",
      default: "duration: 3000",
      desc: "커스텀 타입의 토스트를 표시합니다. 'loading' 타입의 경우 ID를 반환합니다.",
    },
  ];

  const toastPropsApi = [
    {
      prop: "id",
      type: "string",
      default: "Required",
      desc: "토스트의 고유 식별자입니다. (자동 생성)",
    },
    {
      prop: "type",
      type: "'success' | 'error' | 'warning' | 'info' | 'loading'",
      default: "Required",
      desc: "토스트의 타입을 지정합니다.",
    },
    {
      prop: "message",
      type: "string",
      default: "Required",
      desc: "표시할 메시지 내용입니다.",
    },
    {
      prop: "duration",
      type: "number",
      default: "3000",
      desc: "토스트가 표시되는 시간(밀리초)입니다. 'loading' 타입은 이 값을 무시합니다.",
    },
    {
      prop: "onClose",
      type: "(id: string) => void",
      default: "Required",
      desc: "토스트를 닫는 콜백 함수입니다.",
    },
  ];

  const handleLoadingDismissDemo = () => {
    // 1. 로딩 토스트를 표시하고 ID를 저장
    const loadingId = toast.loading("데이터를 처리 중입니다...");

    // 2. 3초 후 작업이 완료되었다고 가정하고 토스트 해제 및 성공 메시지 표시
    setTimeout(() => {
      toast.dismissToast(loadingId);
      toast.success("데이터 처리가 완료되었습니다!", 3000);
    }, 3000);
  };

  const handlePermanentLoading = () => {
    toast.loading("사용자가 수동으로 닫거나 dismissToast를 호출해야 닫힙니다.");
  };

  return (
    <main className="max-w-4xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Toast (알림)
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          화면 우측 상단에 표시되는 짧은 알림 메시지 컴포넌트입니다. Modern
          Glassmorphism 디자인으로 구성되어 있으며, 자동으로 사라지거나 수동으로
          제어할 수 있습니다.
        </p>
      </section>

      {/* 2. Installation */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Installation
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          애플리케이션의 최상위 레벨에서 `ToastProvider`로 감싸주세요.
        </p>
        <CodeBlock
          code={`
// ToastProvider는 앱의 최상위 컴포넌트에 한 번만 배치되어야 합니다.
import { ToastProvider } from './ToastSystem';

export default function RootComponent({ children }) {
  return (
    <ToastProvider>
      {children}
    </ToastProvider>
  );
}
`}
        />
      </section>

      {/* 3. Basic Usage (Auto-Dismiss) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Basic Usage (자동 해제)
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `useToast` 훅을 사용하여 간단하게 토스트를 호출할 수 있습니다.
          (Success, Error, Warning, Info는 기본 3초 후 자동 해제됩니다.)
        </p>

        <PreviewBox>
          <Button
            color="green"
            onClick={() => toast.success("성공적으로 저장되었습니다!")}
          >
            Show Success
          </Button>
          <Button
            color="red"
            onClick={() => toast.error("오류가 발생했습니다.")}
          >
            Show Error
          </Button>
          <Button
            color="yellow"
            onClick={() => toast.warning("경고 메시지입니다.")}
          >
            Show Warning
          </Button>
          <Button
            color="blue"
            onClick={() => toast.info("정보를 알려드립니다.")}
          >
            Show Info
          </Button>
        </PreviewBox>
        <CodeBlock
          code={`
import { useToast } from './ToastSystem';

function MyComponent() {
  const toast = useToast();

  const handleSave = () => {
    // ... 로직
    toast.success('성공적으로 저장되었습니다!');
  };

  return <button onClick={handleSave}>저장</button>;
}
`}
        />
      </section>

      {/* 4. Loading & Manual Dismissal (New Feature) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Loading & Manual Dismissal (수동 해제)
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          API 호출과 같이 완료 시점을 알 수 없는 비동기 작업에 대해 토스트를
          자동으로 닫지 않고, 코드에서 명시적으로 해제할 때 사용합니다.
        </p>

        <h3 className="mt-6 text-xl font-semibold">
          Step 1: `loading()` 호출 및 ID 저장
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          `toast.loading(message)`를 호출하면 로딩 토스트가 표시되고, 이
          토스트를 제어할 수 있는 고유 ID(`string`)가 반환됩니다.
        </p>

        <h3 className="mt-6 text-xl font-semibold">
          Step 2: `dismissToast(id)`로 해제
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          비동기 작업이 완료되면, 저장해 두었던 ID를 사용하여
          `toast.dismissToast(id)`를 호출해 토스트를 닫습니다.
        </p>

        <PreviewBox>
          <Button color="slate" onClick={handleLoadingDismissDemo}>
            Show Loading (3초 후 성공)
          </Button>
          <Button color="gray" onClick={handlePermanentLoading}>
            Show Permanent Loading
          </Button>
        </PreviewBox>
        <CodeBlock
          code={`
const { loading, dismissToast, success } = useToast();

const handleSubmit = async (data) => {
  // 1. 로딩 토스트 표시하고 ID 저장
  const loadingId = loading('데이터를 처리 중입니다...');

  try {
    // 2. 비동기 API 호출 (예시를 위해 setTimeout 사용)
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // 3. 작업 성공 후 로딩 토스트 해제
    dismissToast(loadingId);
    success('데이터 처리가 완료되었습니다!', 3000);
  } catch (error) {
    // 3. 작업 실패 후 로딩 토스트 해제 및 에러 표시
    dismissToast(loadingId);
    error('처리 중 오류가 발생했습니다.');
  }
};
`}
        />
      </section>

      {/* 5. Custom Duration */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Custom Duration
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          두 번째 인자로 표시 시간(밀리초)을 지정할 수 있습니다. 기본값은
          3000ms(3초)입니다. `loading` 타입은 이 값을 무시합니다.
        </p>
        <PreviewBox>
          <Button
            color="purple"
            onClick={() => toast.info("이 메시지는 5초간 표시됩니다.", 5000)}
          >
            Show 5s Toast
          </Button>
          <Button
            color="gray"
            onClick={() => toast.success("짧은 메시지", 1000)}
          >
            Show 1s Toast
          </Button>
        </PreviewBox>
        <CodeBlock
          code={`
// 5초 동안 표시
toast.info('이 메시지는 5초간 표시됩니다.', 5000);

// 1초 동안 표시
toast.success('짧은 메시지', 1000);
`}
        />
      </section>

      {/* 6. Multiple Toasts */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Multiple Toasts
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          여러 토스트를 동시에 표시할 수 있습니다. 각 토스트는 독립적으로
          동작합니다.
        </p>
        <PreviewBox>
          <Button
            color="blue"
            onClick={() => {
              toast.success("첫 번째 알림");
              setTimeout(() => toast.info("두 번째 알림"), 500);
              setTimeout(() => toast.warning("세 번째 알림"), 1000);
            }}
          >
            Show Multiple Toasts
          </Button>
        </PreviewBox>
        <CodeBlock
          code={`
const handleMultipleActions = async () => {
  toast.success('첫 번째 알림');
  
  setTimeout(() => {
    toast.info('두 번째 알림');
  }, 500);
  
  setTimeout(() => {
    toast.warning('세 번째 알림');
  }, 1000);
};
`}
        />
      </section>

      {/* 7. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <h3 className="mt-6 text-xl font-semibold">useToast Hook</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          토스트를 호출하기 위한 훅입니다.
        </p>
        <ApiTable data={toastHookApi} /> {/* Updated Table */}
        <h3 className="mt-8 text-xl font-semibold">Toast Props</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          내부적으로 사용되는 Toast 컴포넌트의 props입니다. (직접 사용 불필요)
        </p>
        <ApiTable data={toastPropsApi} /> {/* Updated Table */}
      </section>

      {/* 8. Features */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Features
        </h2>
        <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              ✨ Modern Design
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Glassmorphism 효과로 세련된 UI
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              🎨 5가지 타입
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              Success, Error, Warning, Info, **Loading**
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              ⏱️ 자동 & 수동 닫힘
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              일반 알림은 자동 해제, 로딩 알림은 수동 해제
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              🎬 부드러운 애니메이션
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              슬라이드 인/아웃 효과
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              📱 반응형
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              모바일 환경에 최적화
            </p>
          </div>
          <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-4">
            <h3 className="font-semibold text-slate-900 dark:text-slate-100">
              🔧 간편한 사용
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              단 한 줄로 토스트 호출
            </p>
          </div>
        </div>
      </section>

      {/* 9. Notes */}
      <section className="mt-12 mb-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Notes
        </h2>
        <div className="mt-4 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20 p-4 rounded">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            💡 <strong>Tip:</strong> 로딩 토스트를 사용한 후에는 반드시
            `dismissToast(id)`를 호출하여 해제해 주세요. 해제하지 않으면
            토스트가 화면에 계속 남아있게 됩니다.
          </p>
        </div>
        <div className="mt-4 border-l-4 border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded">
          <p className="text-sm text-slate-700 dark:text-slate-300">
            ⚠️ <strong>Warning:</strong> 토스트는 사용자의 주의를 끌지만
            방해하지 않아야 합니다. 중요한 작업 완료, 오류 발생, **비동기 작업의
            상태** 표시에만 사용하세요.
          </p>
        </div>
      </section>
    </main>
  );
}
