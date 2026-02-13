"use client";

/* PENCIL: SplitButton 및 예제용 아이콘 추가 */
import { Fragment, useState } from "react";
import {
  Button,
  EditButton,
  DeleteButton,
  PlaygroundButton,
  SaveButton,
  CancelButton,
  CloseButton,
  ConfirmButton,
  ToggleButton,
  SplitButton /* PENCIL: SplitButton 임포트 */,
} from "@we/ai-template";
import type {
  StyleButtonProps,
  SplitDropdownItem /* PENCIL: SplitDropdownItem 타입 임포트 */,
} from "@we/ai-template";
import { Trash2 } from "lucide-react"; /* PENCIL: 예제용 아이콘 임포트 */

function CodeBlock({ code }: { code: string }) {
  return (
    <pre>
      <code>{code.trim()}</code>
    </pre>
  );
}

/** 시각적 예시를 감싸는 테두리 박스 */
function PreviewBox({
  children,
  title,
}: {
  children: React.ReactNode;
  title?: string;
}) {
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg mt-4">
      {title && (
        <div className="bg-slate-50 dark:bg-slate-800/50 px-4 py-2 border-b border-slate-200 dark:border-slate-700 text-sm font-semibold rounded-t-lg">
          {title}
        </div>
      )}
      <div className="flex flex-wrap items-center gap-3 p-6">{children}</div>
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
            <th className="p-2 w-1/5">Prop</th>
            <th className="p-2 w-1/4">Type</th>
            <th className="p-2 w-1/5">Default</th>
            <th className="p-2 w-2/5">Description</th>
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
export default function ButtonDocsPage() {
  const [isChecked, setIsChecked] = useState(false);

  // Button 컴포넌트에서 사용 가능한 색상 목록
  const colors: StyleButtonProps["color"][] = [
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

  /* PENCIL: SplitButton 예제용 드롭다운 아이템 정의 */
  const deployActions: SplitDropdownItem[] = [
    {
      label: "Delete",
      onClick: () => alert("Dropdown Action: Delete"),
      icon: <Trash2 size={14} />,
      className: "delete-btn", // Semantic Button 스타일 적용
    },
  ];

  const buttonApi = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "Required",
      desc: "버튼 내부에 표시될 텍스트, 아이콘 등의 React 노드입니다.",
    },
    {
      prop: "onClick",
      type: "(e?: React.MouseEvent) => void",
      default: "() => {}",
      desc: "버튼 클릭 시 실행될 이벤트 핸들러입니다.",
    },
    {
      prop: "color",
      type: "slate | gray | ... | cyan",
      default: "'blue'",
      desc: "버튼의 사전 정의된 색상 테마를 지정합니다. (Base Button 전용)",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      desc: "true일 경우 버튼을 비활성화하고, 클릭 이벤트를 막습니다.",
    },
    {
      prop: "type",
      type: "'button' | 'submit' | 'reset'",
      default: "'button'",
      desc: "버튼의 HTML type 속성입니다. 폼 내부에서 사용할 때 유용합니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "추가적인 Tailwind CSS 클래스를 적용하여 스타일을 커스텀할 수 있습니다.",
    },
    {
      prop: "style",
      type: "React.CSSProperties",
      default: "{}",
      desc: "인라인 스타일을 적용하여 세밀하게 디자인을 조정할 수 있습니다.",
    },
    {
      prop: "high",
      type: "boolean",
      default: "false",
      desc: "true일 경우, 채도가 높은 배경색과 흰색 글씨 스타일(Solid)을 적용합니다.",
    },
  ];

  const toggleApi = [
    {
      prop: "checked",
      type: "boolean",
      default: "Required",
      desc: "토글의 On/Off 상태를 나타내는 boolean 값입니다. 부모 컴포넌트에서 상태를 제어해야 합니다.",
    },
    {
      prop: "handleToggleMode",
      type: "() => void",
      default: "Required",
      desc: "토글 버튼 클릭 시 호출될 함수로, 'checked' 상태를 변경하는 로직을 포함해야 합니다.",
    },
  ];

  /* PENCIL: SplitButton API 데이터 추가 */
  const splitButtonApi = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "Required",
      desc: "메인 버튼에 표시될 텍스트 또는 아이콘입니다.",
    },
    {
      prop: "onClick",
      type: "(e?: React.MouseEvent) => void",
      default: "Required",
      desc: "메인 버튼 클릭 시 실행될 이벤트 핸들러입니다.",
    },
    {
      prop: "dropdownItems",
      type: "SplitDropdownItem[]",
      default: "Required",
      desc: "드롭다운 메뉴에 표시될 아이템 배열입니다. (SplitDropdownItem: { label, onClick, icon?, className? })",
    },
    {
      prop: "color",
      type: "slate | gray | ... | cyan",
      default: "'blue'",
      desc: "버튼 그룹 전체에 적용될 색상 테마입니다.",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      desc: "true일 경우 버튼 그룹 전체를 비활성화합니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Button
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          사용자의 액션을 유도하기 위한 다양한 형태의 버튼 컴포넌트
          라이브러리입니다. 유연한 `Button`과 특정 목적을 위한 `Semantic
          Button`으로 구성됩니다.
        </p>
      </header>

      {/* 2. Base Button */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          1. 기본 버튼 (Base Button)
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `Button` 컴포넌트는 가장 기본적인 버튼입니다. `color` prop을 통해
          다양한 색상 테마를 적용할 수 있으며, `disabled`, `onClick` 등 표준
          속성을 지원하여 높은 유연성을 제공합니다.
        </p>
        <PreviewBox title="Color Variants">
          {colors.map((color) => (
            <Fragment key={color}>
              <Button color={color}>
                {color?.charAt(0).toUpperCase() + color?.slice(1)}
              </Button>
            </Fragment>
          ))}
        </PreviewBox>
        <CodeBlock
          code={`
<Button color="slate">Slate</Button>
<Button color="red">Red</Button>
<Button color="green">Green</Button>
{/* ... 10가지 색상 테마 지원 */}
          `}
        />
        <PreviewBox title="High Saturation Colors">
          {colors.slice(0, 5).map((color) => (
            <Fragment key={color}>
              <Button color={color} high>
                {color?.charAt(0).toUpperCase() + color?.slice(1)}
              </Button>
            </Fragment>
          ))}
        </PreviewBox>
        <CodeBlock
          code={`
<Button color="red" high>Red</Button>
<Button color="blue" high>Blue</Button>
          `}
        />
        <PreviewBox title="Disabled State">
          <Button color="blue" disabled>
            Default Disabled
          </Button>
          <Button color="red" disabled>
            Red Disabled
          </Button>
        </PreviewBox>
        <CodeBlock
          code={`
<Button color="blue" disabled>Disabled</Button>
          `}
        />
      </section>

      {/* 3. Semantic Variants */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          2. 목적별 버튼 (Semantic Variants)
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          '수정', '삭제', '저장'과 같이 명확한 의미를 가지는 버튼들입니다.
          `Button` 컴포넌트를 기반으로 각 목적에 맞게 스타일이 사전 정의되어
          있어 일관된 UI를 쉽게 구축할 수 있습니다. `color` prop은 받지 않으며,
          다른 모든 `StyleButtonProps`는 상속받습니다.
        </p>
        <PreviewBox title="Available Variants">
          <EditButton>Edit</EditButton>
          <DeleteButton>Delete</DeleteButton>
          <ConfirmButton>Confirm</ConfirmButton>
          <SaveButton>Save</SaveButton>
          <PlaygroundButton>Playground</PlaygroundButton>
          <CancelButton>Cancel</CancelButton>
          <CloseButton>Close</CloseButton>
        </PreviewBox>
        <CodeBlock
          code={`
<EditButton>Edit</EditButton>
<DeleteButton>Delete</DeleteButton>
<ConfirmButton>Confirm</ConfirmButton>
<SaveButton>Save</SaveButton>
          `}
        />
        <PreviewBox title="Disabled State">
          <DeleteButton disabled>Delete Disabled</DeleteButton>
          <ConfirmButton disabled>Confirm Disabled</ConfirmButton>
        </PreviewBox>
        <CodeBlock
          code={`
<DeleteButton disabled>Disabled</DeleteButton>
          `}
        />
      </section>

      {/* 4. Toggle Button */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          3. 토글 버튼 (Toggle Button)
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          On/Off 상태를 가지는 스위치 형태의 버튼입니다. `checked` 와
          `handleToggleMode` prop을 필수로 요구하며, 상태 관리는 부모
          컴포넌트에서 이루어져야 합니다.
        </p>
        <PreviewBox>
          <div className="flex items-center gap-4">
            <ToggleButton
              checked={isChecked}
              handleToggleMode={() => setIsChecked(!isChecked)}
            />
            <span
              className={`text-sm font-semibold ${
                isChecked ? "text-blue-600" : "text-slate-500"
              }`}
            >
              {isChecked ? "ON" : "OFF"}
            </span>
          </div>
        </PreviewBox>
        <CodeBlock
          code={`
// 1. 부모 컴포넌트에서 상태를 정의합니다.
const [isChecked, setIsChecked] = useState(false);

// 2. 상태와 핸들러를 props로 전달합니다.
<ToggleButton
  checked={isChecked}
  handleToggleMode={() => setIsChecked(!isChecked)}
/>
          `}
        />
      </section>

      {/* PENCIL: 4. Split Button 섹션 추가 */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          4. 스플릿 버튼 (Split Button)
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          주요 액션과 하나 이상의 보조 액션(드롭다운)을 하나의 버튼 그룹으로
          묶어줍니다. 레이아웃을 일관되게 유지하면서 여러 동작을 제공할 때
          유용합니다.
        </p>
        <PreviewBox title="Usage Example">
          <SplitButton
            color="blue"
            onClick={() => alert("Main Action: Deploy")}
            dropdownItems={deployActions}
          >
            Deploy
          </SplitButton>
          <SplitButton
            color="gray"
            disabled
            onClick={() => {}}
            dropdownItems={[{ label: "Disabled", onClick: () => {} }]}
          >
            Disabled
          </SplitButton>
        </PreviewBox>
        <CodeBlock
          code={`
// 0. (Optional) 아이콘 임포트
import { Trash2 } from "lucide-react";

// 1. 드롭다운 아이템을 정의합니다 (label, onClick은 필수).
const deployActions: SplitDropdownItem[] = [
  {
    label: "Delete",
    onClick: () => alert("Delete action"),
    icon: <Trash2 size={14} />,
    className: "delete-btn", // Semantic Button 스타일 적용 가능
  },
];

// 2. SplitButton을 렌더링합니다.
<SplitButton
  color="blue"
  onClick={() => alert("Main action")}
  dropdownItems={deployActions}
>
  Deploy
</SplitButton>
            `}
        />
      </section>
      {/* PENCIL: 섹션 추가 완료 */}

      {/* PENCIL: 5. API Reference로 번호 변경 */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          5. API Reference
        </h2>

        <h3 className="mt-6 text-xl font-semibold">
          Button & Semantic Variants
        </h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `Button`, `EditButton`, `DeleteButton` 등 모든 버튼이 상속받는 공통
          Props입니다.
        </p>
        <ApiTable data={buttonApi} />

        <h3 className="mt-8 text-xl font-semibold">ToggleButton</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `ToggleButton` 전용 Props입니다.
        </p>
        <ApiTable data={toggleApi} />

        {/* PENCIL: SplitButton API 테이블 추가 */}
        <h3 className="mt-8 text-xl font-semibold">SplitButton</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `SplitButton` 전용 Props입니다. (Button의 `className`, `style`,
          `disabled` 등 기본 Props도 상속받습니다)
        </p>
        <ApiTable data={splitButtonApi} />
      </section>
    </main>
  );
}
