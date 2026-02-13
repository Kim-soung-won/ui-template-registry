/**
 * 목표: 'withExtraEnhancedTable' 고차 컴포넌트(HOC)를 실제 호출하여
 * 컴포넌트를 생성하고, 그 결과물이 어떻게 화면에 표출되는지 보여주는 문서 페이지입니다.
 */
"use client";

import {
  TableHeadCellType,
  withEnhancedTableHead,
  withExtraEnhancedTable,
} from "@we/ai-template";
import React, { useState } from "react";
import { ApiTable, CodeBlock } from "../../../components/docs";
/* * [수정] 실제 HOC와 관련 컴포넌트를 정확한 경로에서 가져옵니다.
 * (경로는 프로젝트 구조 src/components/table/... 에 따릅니다)
 */

/* * ---------------------------------------------------------------------------
 * 1. 데이터 타입 및 헤더 정의 (실제 사용 예시)
 * ---------------------------------------------------------------------------
 */
interface UserData {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "User" | "Guest";
  lastLogin: string;
}

const userTableHeadCells: TableHeadCellType[] = [
  { name: "name", label: "이름" },
  { name: "email", label: "이메일" },
  { name: "role", label: "권한" },
  { name: "lastLogin", label: "마지막 접속" },
  { name: "work", label: "관리" }, // 'work'는 클릭 이벤트 제외 대상
];

/* * ---------------------------------------------------------------------------
 * 2. HOC를 이용한 실제 테이블 컴포넌트 생성 (핵심 포인트)
 * ---------------------------------------------------------------------------
 */
/* * [수정] 고차 컴포넌트를 호출하여 'EnhancedUserTable' 컴포넌트를 생성합니다. */
const EnhancedUserTable = withExtraEnhancedTable<UserData>({
  props: {
    /* internalProps로 넘길 전역 설정이 있다면 여기에 기입 */
    namespace: "user-list-management",
  },
});
export const EnhancedTableHead = withEnhancedTableHead<UserData>(() => null);
/* * ---------------------------------------------------------------------------
 * 3. 메인 문서 페이지 컴포넌트
 * ---------------------------------------------------------------------------
 */
export default function EnhancedTableDocsPage() {
  const [currentPage, setCurrentPage] = useState(1);

  /* 테스트 데이터 */
  const mockRows: UserData[] = [
    {
      id: "1",
      name: "홍길동",
      email: "hong@example.com",
      role: "Admin",
      lastLogin: "2024-02-10",
    },
    {
      id: "2",
      name: "김철수",
      email: "kim@example.com",
      role: "User",
      lastLogin: "2024-02-09",
    },
    {
      id: "3",
      name: "이영희",
      email: "lee@example.com",
      role: "User",
      lastLogin: "2024-02-08",
    },
  ];

  /* * [정보] 각 셀을 어떻게 렌더링할지 정의하는 함수 */
  const renderUserCells = (row: UserData, cell: TableHeadCellType) => {
    switch (cell.name) {
      case "role":
        return (
          <span
            className={`px-2 py-1 rounded text-xs font-bold ${
              row.role === "Admin"
                ? "bg-purple-100 text-purple-700"
                : "bg-slate-100 text-slate-700"
            }`}
          >
            {row.role}
          </span>
        );
      case "work":
        return (
          <button className="text-blue-500 hover:underline text-xs font-bold uppercase">
            Edit
          </button>
        );
      default:
        return <span>{(row as any)[cell.name]}</span>;
    }
  };

  /* API Reference 데이터 */
  const apiData = [
    {
      prop: "rows",
      type: "T[]",
      default: "[]",
      desc: "렌더링할 데이터 배열입니다.",
    },
    {
      prop: "tableHeadCells",
      type: "TableHeadCellType[]",
      default: "Required",
      desc: "테이블 헤더 셀 배열입니다.",
    },
    {
      prop: "isSuccess",
      type: "boolean",
      default: "false",
      desc: "true일 때 데이터를 렌더링합니다.",
    },
    {
      prop: "isLoading",
      type: "boolean",
      default: "false",
      desc: "true일 때 로딩 메시지를 표시합니다.",
    },
    {
      prop: "isPagination",
      type: "boolean",
      default: "false",
      desc: "페이지네이션 하단 표시 여부입니다.",
    },
    {
      prop: "paginate",
      type: "PaginationProps",
      default: "Required",
      desc: "페이지네이션 상태 및 핸들러입니다.",
    },
    {
      prop: "TableToolbar",
      type: "ReactNode",
      default: "undefined",
      desc: "상단에 배치될 툴바 영역입니다.",
    },
  ];

  return (
    <main className="max-w-5xl mx-auto p-4 md:p-8">
      {/* Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          withExtraEnhancedTable (HOC)
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          실제 HOC를 통해 생성된 테이블 컴포넌트의 렌더링 결과와 스타일을
          확인합니다.
        </p>
      </section>

      {/* 4. [수정] 실제 UI Preview (HOC 결과물 직접 렌더링) */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 border-b pb-2">
          Live UI Preview
        </h2>
        <p className="mt-4 text-sm text-slate-500 mb-6">
          아래 테이블은 `withExtraEnhancedTable` 고차 컴포넌트로 생성된
          컴포넌트가 실제 데이터를 받아 렌더링한 모습입니다.
        </p>

        <div className="p-4 border border-slate-200 dark:border-slate-800 rounded-2xl bg-slate-50/30 dark:bg-slate-900/20 shadow-sm">
          {/* * [수정] 생성된 'EnhancedUserTable'을 실제 데이터와 함께 호출합니다. */}
          <EnhancedUserTable
            isSuccess={true}
            rows={mockRows}
            tableHeadCells={userTableHeadCells}
            renderCells={renderUserCells}
            isPagination={true}
            selectable={true}
            TableHead={
              <EnhancedTableHead tableHeadCells={userTableHeadCells} />
            }
            TableToolbar={
              <div className="flex gap-2 mb-4 p-2 bg-white dark:bg-slate-900 rounded-lg shadow-sm w-full">
                <button className="px-3 py-1.5 bg-blue-600 text-white text-xs font-bold rounded">
                  전체 승인
                </button>
                <button className="px-3 py-1.5 border border-slate-200 text-xs font-bold rounded">
                  목록 삭제
                </button>
              </div>
            }
            paginate={{
              currentPage: currentPage,
              totalPages: 5,
              totalItems: 15,
              onPageChange: (page) => setCurrentPage(page),
            }}
            onRowClick={(row) => console.log("Row Clicked:", row)}
            isLoading={false}
          />
        </div>
      </section>

      {/* 5. Usage Code */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Implementation Code
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          위의 UI를 구현하기 위해 HOC를 정의하고 사용하는 방법입니다.
        </p>

        <h3 className="mt-6 text-lg font-bold">1. 컴포넌트 생성 (HOC 정의)</h3>
        <CodeBlock
          code={`
import { withExtraEnhancedTable } from "@/components/table/withExtraEnhancedTable";

// T 타입을 지정하여 테이블 컴포넌트 생성
const UserTable = withExtraEnhancedTable<UserData>({
  props: { namespace: "user-management" }
});
          `}
        />

        <h3 className="mt-8 text-lg font-bold">2. 비즈니스 로직에서 사용</h3>
        <CodeBlock
          code={`
<UserTable 
  rows={data}
  tableHeadCells={headers}
  isSuccess={true}
  isPagination={true}
  renderCells={(row, col) => <span>{row[col.name]}</span>}
  paginate={{
    currentPage: 1,
    totalPages: 5,
    onPageChange: (page) => setPage(page)
  }}
  TableToolbar={<MyToolbar />}
/>
          `}
        />
      </section>

      {/* API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100 font-mono">
          API: CombinedTableProps
        </h2>
        <ApiTable data={apiData} />
      </section>
    </main>
  );
}
