"use client";

import { useState } from "react";
import { Tab, type TabItem } from "@we/ai-template";
import { Bot, GitBranch, Settings, User } from "lucide-react";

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
      <div className="p-6">{children}</div>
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

function ColorTabsDemo() {
  const colors = [
    "blue",
    "gray",
    "red",
    "green",
    "yellow",
    "purple",
    "pink",
    "cyan",
    "common",
  ] as const;
  const [activeStates, setActiveStates] = useState<Record<string, string>>({});

  return (
    <div className="space-y-4">
      {colors.map((color) => {
        const activeKey = `color-${color}`;
        const active = activeStates[activeKey] || "tab1";
        const items: TabItem[] = [
          { id: "tab1", label: `${color} 탭 1` },
          { id: "tab2", label: `${color} 탭 2` },
        ];
        return (
          <div key={color}>
            <p className="text-sm font-medium mb-2 capitalize">{color}</p>
            <Tab
              items={items}
              activeTab={active}
              onTabChange={(tabId) => {
                setActiveStates((prev) => ({ ...prev, [activeKey]: tabId }));
              }}
              color={color}
            />
          </div>
        );
      })}
    </div>
  );
}

export default function TabDocsPage() {
  const [activeTab1, setActiveTab1] = useState("icon-count");
  const [activeTab2, setActiveTab2] = useState("tab1");
  const [activeTab3, setActiveTab3] = useState("settings");
  const [activeTab4, setActiveTab4] = useState("red1");
  const [activeTab5, setActiveTab5] = useState("green1");
  const [activeTab6, setActiveTab6] = useState("purple1");
  const [activeTab7, setActiveTab7] = useState("custom1");

  // 예제 1: 아이콘과 배지가 있는 탭
  const tabItems1: TabItem[] = [
    {
      id: "icon-count",
      label: "아이콘과 카운트가 있는 탭",
      icon: <Bot size={18} />,
      count: 5,
    },
    {
      id: "icon-count-2",
      label: "아이콘과 카운트가 있는 탭 2",
      icon: <GitBranch size={18} />,
      count: 12,
    },
  ];

  // 예제 2: 기본 탭 (아이콘, 배지 없음)
  const tabItems2: TabItem[] = [
    {
      id: "tab1",
      label: "첫 번째 탭",
    },
    {
      id: "tab2",
      label: "두 번째 탭",
    },
    {
      id: "tab3",
      label: "세 번째 탭",
    },
  ];

  // 예제 3: 커스텀 배지
  const tabItems3: TabItem[] = [
    {
      id: "settings",
      label: "설정",
      icon: <Settings size={18} />,
      badge: "New",
    },
    {
      id: "profile",
      label: "프로필",
      icon: <User size={18} />,
      count: 3,
    },
  ];

  // 예제 4: 색상 변형 - Red
  const tabItems4: TabItem[] = [
    {
      id: "red1",
      label: "Red 탭 1",
      count: 3,
    },
    {
      id: "red2",
      label: "Red 탭 2",
      count: 7,
    },
  ];

  // 예제 5: 색상 변형 - Green
  const tabItems5: TabItem[] = [
    {
      id: "green1",
      label: "Green 탭 1",
      icon: <Bot size={18} />,
      count: 5,
    },
    {
      id: "green2",
      label: "Green 탭 2",
      icon: <GitBranch size={18} />,
      count: 12,
    },
  ];

  // 예제 6: 색상 변형 - Purple
  const tabItems6: TabItem[] = [
    {
      id: "purple1",
      label: "Purple 탭 1",
    },
    {
      id: "purple2",
      label: "Purple 탭 2",
    },
    {
      id: "purple3",
      label: "Purple 탭 3",
    },
  ];

  // 예제 7: buttonClassName 사용자 정의
  const tabItems7: TabItem[] = [
    {
      id: "custom1",
      label: "커스텀 탭 1",
      count: 2,
    },
    {
      id: "custom2",
      label: "커스텀 탭 2",
      count: 4,
    },
    {
      id: "custom3",
      label: "커스텀 탭 3",
    },
  ];

  const tabApi = [
    {
      prop: "items",
      type: "TabItem[]",
      default: "required",
      desc: "탭 아이템 배열입니다. 각 아이템은 id, label, icon(선택), badge(선택), count(선택)를 포함합니다.",
    },
    {
      prop: "activeTab",
      type: "string",
      default: "required",
      desc: "현재 활성화된 탭의 id입니다.",
    },
    {
      prop: "onTabChange",
      type: "(tabId: string) => void",
      default: "required",
      desc: "탭이 변경될 때 호출되는 콜백 함수입니다.",
    },
    {
      prop: "className",
      type: "string",
      default: "''",
      desc: "탭 컨테이너에 추가할 CSS 클래스입니다.",
    },
    {
      prop: "color",
      type: "blue | gray | red | green | yellow | purple | pink | cyan | common",
      default: "'blue'",
      desc: "활성 탭의 색상 테마입니다. 9가지 색상 옵션을 지원합니다.",
    },
    {
      prop: "buttonClassName",
      type: "string",
      default: "''",
      desc: "각 탭 버튼에 공통으로 적용할 추가 클래스입니다. (예: 라운드, 배경 등)",
    },
  ];

  const tabItemApi = [
    {
      prop: "id",
      type: "string",
      default: "required",
      desc: "탭의 고유 식별자입니다. activeTab과 비교하여 활성 상태를 결정합니다.",
    },
    {
      prop: "label",
      type: "string",
      default: "required",
      desc: "탭에 표시될 텍스트입니다.",
    },
    {
      prop: "icon",
      type: "ReactNode",
      default: "undefined",
      desc: "탭 앞에 표시될 아이콘입니다. lucide-react 등의 아이콘을 사용할 수 있습니다.",
    },
    {
      prop: "badge",
      type: "ReactNode",
      default: "undefined",
      desc: "탭에 표시될 커스텀 배지입니다. count와 함께 사용할 수 없으며, badge가 우선됩니다.",
    },
    {
      prop: "count",
      type: "number",
      default: "undefined",
      desc: "탭에 표시될 숫자 배지입니다. badge가 없을 때만 표시됩니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <header>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          Tab
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          콘텐츠를 논리적으로 그룹화하고 전환할 수 있는 탭 컴포넌트입니다.
          아이콘, 배지, 카운트를 지원하며 다크모드를 완벽하게 지원합니다.
        </p>
      </header>

      {/* 2. Basic Usage */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          1. 기본 사용법
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `Tab` 컴포넌트는 `items` 배열을 받아 탭 목록을 렌더링합니다.
          `activeTab`과 `onTabChange`를 통해 탭 상태를 관리합니다.
        </p>
        <PreviewBox title="기본 탭">
          <Tab
            items={tabItems2}
            activeTab={activeTab2}
            onTabChange={setActiveTab2}
          />
        </PreviewBox>
        <CodeBlock
          code={`
import { Tab, type TabItem } from "@we/ai-template";
import { useState } from "react";

const [activeTab, setActiveTab] = useState("tab1");

const items: TabItem[] = [
  { id: "tab1", label: "첫 번째 탭" },
  { id: "tab2", label: "두 번째 탭" },
  { id: "tab3", label: "세 번째 탭" },
];

<Tab items={items} activeTab={activeTab} onTabChange={setActiveTab} />
          `}
        />
      </section>

      {/* 3. With Icons and Count */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          2. 아이콘과 카운트 배지
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          각 탭에 아이콘과 숫자 카운트를 표시할 수 있습니다. 활성 탭의 배지는
          색상이 변경되어 시각적 피드백을 제공합니다.
        </p>
        <PreviewBox title="아이콘과 카운트가 있는 탭">
          <Tab
            items={tabItems1}
            activeTab={activeTab1}
            onTabChange={setActiveTab1}
          />
        </PreviewBox>
        <CodeBlock
          code={`
import { Tab, type TabItem } from "@we/ai-template";
import { Bot, GitBranch } from "lucide-react";

const items: TabItem[] = [
  {
    id: "icon-count",
    label: "아이콘과 카운트가 있는 탭",
    icon: <Bot size={18} />,
    count: 5,
  },
  {
    id: "icon-count-2",
    label: "아이콘과 카운트가 있는 탭 2",
    icon: <GitBranch size={18} />,
    count: 12,
  },
];

<Tab items={items} activeTab={activeTab} onTabChange={setActiveTab} />
          `}
        />
      </section>

      {/* 4. Custom Badge */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          3. 커스텀 배지
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          숫자 대신 커스텀 배지(예: &quot;New&quot;, &quot;Hot&quot; 등)를
          표시할 수 있습니다. \`badge\`와 \`count\`는 함께 사용할 수 없으며,
          \`badge\`가 우선됩니다.
        </p>
        <PreviewBox title="커스텀 배지가 있는 탭">
          <Tab
            items={tabItems3}
            activeTab={activeTab3}
            onTabChange={setActiveTab3}
          />
        </PreviewBox>
        <CodeBlock
          code={`
const items: TabItem[] = [
  {
    id: "settings",
    label: "설정",
    icon: <Settings size={18} />,
    badge: "New",
  },
  {
    id: "profile",
    label: "프로필",
    icon: <User size={18} />,
    count: 3,
  },
];
          `}
        />
      </section>

      {/* 4. Color Variants */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          4. 색상 변형
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          \`color\` prop을 통해 활성 탭의 색상을 변경할 수 있습니다. 9가지 색상
          옵션(blue, gray, red, green, yellow, purple, pink, cyan, common)을
          지원합니다.
        </p>
        <PreviewBox title="Red 색상">
          <Tab
            items={tabItems4}
            activeTab={activeTab4}
            onTabChange={setActiveTab4}
            color="red"
          />
        </PreviewBox>
        <CodeBlock
          code={`
<Tab 
  items={items} 
  activeTab={activeTab} 
  onTabChange={setActiveTab}
  color="red"
/>
          `}
        />
        <PreviewBox title="Green 색상">
          <Tab
            items={tabItems5}
            activeTab={activeTab5}
            onTabChange={setActiveTab5}
            color="green"
          />
        </PreviewBox>
        <CodeBlock
          code={`
<Tab 
  items={items} 
  activeTab={activeTab} 
  onTabChange={setActiveTab}
  color="green"
/>
          `}
        />
        <PreviewBox title="Purple 색상">
          <Tab
            items={tabItems6}
            activeTab={activeTab6}
            onTabChange={setActiveTab6}
            color="purple"
          />
        </PreviewBox>
        <CodeBlock
          code={`
<Tab 
  items={items} 
  activeTab={activeTab} 
  onTabChange={setActiveTab}
  color="purple"
/>
          `}
        />
        <PreviewBox title="모든 색상 옵션">
          <ColorTabsDemo />
        </PreviewBox>
        <CodeBlock
          code={`
// 사용 가능한 색상 옵션
<Tab color="blue" />   // 기본값
<Tab color="gray" />
<Tab color="red" />
<Tab color="green" />
<Tab color="yellow" />
<Tab color="purple" />
<Tab color="pink" />
<Tab color="cyan" />
<Tab color="common" />
          `}
        />
      </section>

      {/* 5. Custom Button Class */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          5. 버튼 클래스 커스터마이징
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `buttonClassName`을 사용하면 모든 탭 버튼에 동일한 Tailwind/커스텀
          클래스를 부여할 수 있습니다. 라운드 처리, 배경색, 간격 등을 원하는
          방식으로 확장할 수 있습니다.
        </p>
        <PreviewBox title="rounded-full + hover 배경">
          <Tab
            items={tabItems7}
            activeTab={activeTab7}
            onTabChange={setActiveTab7}
            buttonClassName="rounded-full px-5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
          />
        </PreviewBox>
        <CodeBlock
          code={`
<Tab
  items={items}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  buttonClassName="rounded-full px-5 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
/>
          `}
        />
      </section>

      {/* 6. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          6. API Reference
        </h2>

        <h3 className="mt-6 text-xl font-semibold">Tab Props</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `Tab` 컴포넌트의 Props입니다.
        </p>
        <ApiTable data={tabApi} />

        <h3 className="mt-8 text-xl font-semibold">TabItem</h3>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          `TabItem` 타입의 속성입니다.
        </p>
        <ApiTable data={tabItemApi} />
      </section>
    </main>
  );
}
