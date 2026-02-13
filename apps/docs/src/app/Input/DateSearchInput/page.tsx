"use client";

import { useState } from "react";
import { Calendar, Code, Info } from "lucide-react";
import { DateSearchInput } from "@we/ai-template";

/**
 * [Docs] DateSearchInput 컴포넌트 문서화 페이지
 * - 컴포넌트의 기능, Props 명세, 실제 동작 예시를 포함합니다.
 */
export default function DateSearchInputDocsPage() {
  /* 문서 페이지 내에서 컴포넌트 동작을 시연하기 위한 로컬 상태 */
  const [demoStartDate, setDemoStartDate] = useState("");
  const [demoEndDate, setDemoEndDate] = useState("");

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-10 text-slate-800">
      {/* 1. Header Section: 컴포넌트 제목 및 간단 설명 */}
      <header className="space-y-2 border-b pb-6">
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <Calendar className="w-8 h-8 text-blue-500" />
          DateSearchInput
        </h1>
        <p className="text-slate-500 text-lg">
          시작일과 종료일을 입력받아 기간을 설정하는 검색 필터 컴포넌트입니다.
        </p>
      </header>

      {/* 2. Interactive Demo Section: 실제 동작 확인 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Info className="w-5 h-5 text-blue-500" />
          Preview
        </h2>

        <div className="p-8 border rounded-xl bg-slate-50 shadow-sm flex flex-col items-center gap-6">
          {/* 실제 컴포넌트 렌더링 */}
          <DateSearchInput
            startDate={demoStartDate}
            endDate={demoEndDate}
            setStartDate={setDemoStartDate}
            setEndDate={setDemoEndDate}
          />

          {/* 상태 변화 모니터링 */}
          <div className="w-full bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-sm">
            <p className="text-slate-400 mb-2">// Current State Value</p>
            <div className="grid grid-cols-2 gap-4">
              <div>
                startDate:{" "}
                <span className="text-green-400">"{demoStartDate}"</span>
              </div>
              <div>
                endDate: <span className="text-green-400">"{demoEndDate}"</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Props Specification: 속성 정의표 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Props</h2>
        <div className="overflow-hidden border rounded-lg">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Prop Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Description
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200 text-sm">
              <tr>
                <td className="px-6 py-4 font-mono font-medium text-blue-600">
                  startDate
                </td>
                <td className="px-6 py-4 font-mono text-slate-500">string</td>
                <td className="px-6 py-4">조회 시작 날짜 (YYYY-MM-DD)</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono font-medium text-blue-600">
                  endDate
                </td>
                <td className="px-6 py-4 font-mono text-slate-500">string</td>
                <td className="px-6 py-4">조회 종료 날짜 (YYYY-MM-DD)</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono font-medium text-pink-600">
                  setStartDate
                </td>
                <td className="px-6 py-4 font-mono text-slate-500">
                  (date: string) ={">"} void
                </td>
                <td className="px-6 py-4">시작 날짜 상태 업데이트 함수</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono font-medium text-pink-600">
                  setEndDate
                </td>
                <td className="px-6 py-4 font-mono text-slate-500">
                  (date: string) ={">"} void
                </td>
                <td className="px-6 py-4">종료 날짜 상태 업데이트 함수</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 4. Usage Example: 사용 예시 코드 */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <Code className="w-5 h-5 text-blue-500" />
          Usage
        </h2>
        <div className="bg-slate-900 text-slate-200 p-6 rounded-xl font-mono text-sm overflow-x-auto">
          <pre>{`import { useState } from "react";
import { DateSearchInput } from "@/components/DateSearchInput";

export default function SearchPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  return (
    <div className="p-4">
      <DateSearchInput
        startDate={startDate}
        endDate={endDate}
        setStartDate={setStartDate}
        setEndDate={setEndDate}
      />
      {/* 이후 API 호출 시 startDate, endDate 사용 */}
    </div>
  );
}`}</pre>
        </div>
      </section>
    </div>
  );
}
