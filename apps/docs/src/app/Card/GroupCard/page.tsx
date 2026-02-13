"use client";

import { useState } from "react";

import {
  FormGroupCard,
  FormInnerGroupCard,
  ToggleButton,
} from "@we/ai-template";
import { Settings, User, Bell, Mail, Smartphone } from "lucide-react"; // 예시용 아이콘

/** 예시 코드를 보여주기 위한 간단한 코드 블록 컴포넌트 */
function CodeBlock({ code }: { code: string }) {
  return (
    <pre className="bg-slate-800 dark:bg-slate-900 text-white p-4 rounded-lg overflow-x-auto text-sm mt-4">
      <code>{code.trim()}</code>
    </pre>
  );
}

/** 시각적 예시를 감싸는 테두리 박스 (Grid 레이아웃) */
function PreviewBox({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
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
export default function FormGroupCardDocsPage() {
  const [isToggled, setIsToggled] = useState(false);

  /* 2. API 정의 분리 */
  const cardApi = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "Required",
      desc: "카드의 메인 컨텐츠 영역에 표시될 내용입니다.",
    },
    {
      prop: "title",
      type: "React.ReactNode",
      default: "undefined",
      desc: "카드 상단에 표시될 제목입니다.",
    },
    {
      prop: "icon",
      type: "React.ReactNode",
      default: "undefined",
      desc: "제목 왼쪽에 표시될 아이콘 컴포넌트입니다.",
    },
    {
      prop: "switchComponent",
      type: "React.ReactNode",
      default: "undefined",
      desc: "제목 오른쪽에 표시될 컴포넌트입니다. (예: ToggleButton)",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "카드 컨테이너에 추가할 CSS 클래스입니다.",
    },
  ];

  /* 3. FormInnerGroupCard API 정의 추가 */
  const innerCardApi = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "Required",
      desc: "내부 카드의 컨텐츠 영역에 표시될 내용입니다.",
    },
    {
      prop: "title",
      type: "React.ReactNode",
      default: "undefined",
      desc: "내부 카드 상단에 표시될 제목입니다.",
    },
    {
      prop: "icon",
      type: "React.ReactNode",
      default: "undefined",
      desc: "내부 카드 제목 왼쪽에 표시될 아이콘 컴포넌트입니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Form Group Card
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          설정 폼이나 정보 그룹을 감싸는 데 사용되는 다용도 카드 컴포넌트입니다.
          제목, 아이콘, 액션(스위치 등) 영역을 지원합니다.
        </p>
      </section>

      {/* 2. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>

        {/* 4. FormGroupCard API 테이블 렌더링 */}
        <h3 className="mt-6 text-xl font-semibold">FormGroupCard</h3>
        <ApiTable data={cardApi} />

        {/* 5. FormInnerGroupCard API 테이블 렌더링 */}
        <h3 className="mt-8 text-xl font-semibold">FormInnerGroupCard</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `FormGroupCard` 내부에 중첩된 그룹을 생성하기 위한 컴포넌트입니다.
        </p>
        <ApiTable data={innerCardApi} />
      </section>

      {/* 3. Usage Examples */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Usage Examples
        </h2>

        {/* Example 1 & 2: Basic & With Icon */}
        <PreviewBox>
          {/* Example 1: Basic Usage */}
          <div>
            <h3 className="mt-6 text-xl font-semibold">Basic Usage</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              `title`과 `children`만 사용한 기본 형태입니다.
            </p>
            <div className="mt-4">
              <FormGroupCard title="기본 설정">
                <p>여기에 폼 필드나 컨텐츠가 들어갑니다.</p>
              </FormGroupCard>
            </div>
            <CodeBlock
              code={`
<FormGroupCard title="기본 설정">
  <p>컨텐츠...</p>
</FormGroupCard>
              `}
            />
          </div>

          {/* Example 2: With Icon */}
          <div>
            <h3 className="mt-6 text-xl font-semibold">With Icon</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              `icon` prop을 전달하여 제목에 아이콘을 추가합니다.
            </p>
            <div className="mt-4">
              <FormGroupCard
                title="프로필 설정"
                icon={<User size={20} className="text-slate-500" />}
              >
                <p>여기에 폼 필드나 컨텐츠가 들어갑니다.</p>
              </FormGroupCard>
            </div>
            <CodeBlock
              code={`
import { User } from "lucide-react";

<FormGroupCard
  title="프로필 설정"
  icon={<User size={20} />}
>
  <p>컨텐츠...</p>
</FormGroupCard>
              `}
            />
          </div>
        </PreviewBox>

        {/* Example 3 & 4: With Switch & All Features */}
        <PreviewBox>
          {/* Example 3: With Switch Component */}
          <div>
            <h3 className="mt-6 text-xl font-semibold">With Action</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              `switchComponent` prop에 `ToggleButton` 등을 전달합니다.
            </p>
            <div className="mt-4">
              <FormGroupCard
                title="알림 설정"
                switchComponent={
                  <ToggleButton
                    checked={isToggled}
                    handleToggleMode={() => setIsToggled(!isToggled)}
                  />
                }
              >
                <p>
                  현재 알림 상태:{" "}
                  <span className="font-semibold">
                    {isToggled ? "ON" : "OFF"}
                  </span>
                </p>
              </FormGroupCard>
            </div>
            <CodeBlock
              code={`
"use client";
import { useState } from "react";
import { FormGroupCard, ToggleButton } from "@we/ai-template";

// ...
const [isToggled, setIsToggled] = useState(false);

<FormGroupCard
  title="알림 설정"
  switchComponent={
    <ToggleButton
      checked={isToggled}
      handleToggleMode={() => setIsToggled(!isToggled)}
    />
  }
>
  <p>현재 상태: {isToggled ? "ON" : "OFF"}</p>
</FormGroupCard>
              `}
            />
          </div>

          {/* Example 4: All Features */}
          <div>
            <h3 className="mt-6 text-xl font-semibold">All Features</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              모든 props를 활용한 복합 예시입니다.
            </p>
            <div className="mt-4">
              <FormGroupCard
                title="고급 설정"
                icon={<Settings size={20} className="text-slate-500" />}
                switchComponent={
                  <ToggleButton
                    checked={!isToggled}
                    handleToggleMode={() => setIsToggled(!isToggled)}
                  />
                }
              >
                <p>모든 기능이 활성화되었습니다.</p>
                <p>아이콘, 제목, 스위치, 컨텐츠가 모두 존재합니다.</p>
              </FormGroupCard>
            </div>
            <CodeBlock
              code={`
<FormGroupCard
  title="고급 설정"
  icon={<Settings size={20} />}
  switchComponent={
    <ToggleButton ... />
  }
>
  <p>컨텐츠...</p>
</FormGroupCard>
              `}
            />
          </div>
        </PreviewBox>

        {/* 6. Example 5 수정: FormInnerGroupCard 사용 */}
        <h3 className="mt-8 text-xl font-semibold">
          Nested Grouping (FormInnerGroupCard)
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `FormGroupCard`의 `children`으로 `FormInnerGroupCard` 컴포넌트를
          사용하여 그룹을 중첩할 수 있습니다.
        </p>
        <div className="mt-4">
          <FormGroupCard
            title="알림"
            icon={<Bell size={20} className="text-slate-500" />}
          >
            <div className="flex flex-col gap-4">
              {/* FormInnerGroupCard 사용 예시 */}
              <FormInnerGroupCard
                title="이메일 알림"
                icon={<Mail size={18} className="text-slate-500" />}
              >
                <p>이메일 관련 설정이 여기에 들어갑니다.</p>
              </FormInnerGroupCard>

              {/* FormInnerGroupCard 사용 예시 */}
              <FormInnerGroupCard
                title="푸시 알림"
                icon={<Smartphone size={18} className="text-slate-500" />}
              >
                <p>푸시 알림 관련 설정이 여기에 들어갑니다.</p>
              </FormInnerGroupCard>
            </div>
          </FormGroupCard>
        </div>
        <CodeBlock
          code={`
/* FormInnerGroupCard 컴포넌트를 import 해야 합니다. */
import { FormGroupCard, FormInnerGroupCard } from "@we/ai-template";
import { Bell, Mail, Smartphone } from "lucide-react";

<FormGroupCard title="알림" icon={<Bell />}>
  <div className="flex flex-col gap-4">
    
    {/* FormInnerGroupCard 컴포넌트 사용 */}
    <FormInnerGroupCard 
      title="이메일 알림" 
      icon={<Mail size={18} />}
    >
      <p>...</p>
    </FormInnerGroupCard>

    <FormInnerGroupCard 
      title="푸시 알림" 
      icon={<Smartphone size={18} />}
    >
      <p>...</p>
    </FormInnerGroupCard>

  </div>
</FormGroupCard>
          `}
        />
      </section>
    </main>
  );
}
