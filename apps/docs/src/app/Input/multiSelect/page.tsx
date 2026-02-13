"use client";

import { useState } from "react";
import { Users, Tag, Shield } from "lucide-react";
import { MultiSelect } from "@we/ai-template";

// 1. 예시 데이터 정의
const DEPARTMENTS = [
  { label: "개발팀 (Engineering)", value: "engineering" },
  { label: "디자인팀 (Design)", value: "design" },
  { label: "마케팅팀 (Marketing)", value: "marketing" },
  { label: "영업팀 (Sales)", value: "sales" },
  { label: "인사팀 (HR)", value: "hr" },
];

const ROLES = [
  { label: "관리자 (Admin)", value: "admin" },
  { label: "매니저 (Manager)", value: "manager" },
  { label: "사용자 (User)", value: "user" },
];

export default function MultiSelectDemoPage() {
  // 2. 선택된 옵션을 관리할 State 정의
  const [selectedDepts, setSelectedDepts] = useState<
    { label: string; value: string }[]
  >([]);

  const [selectedRoles, setSelectedRoles] = useState<
    { label: string; value: string }[]
  >([]);

  // 3. 선택 핸들러 함수 (토글 로직 구현)
  // 선택된 상태면 제거하고, 없으면 추가하는 로직입니다.
  const handleDeptSelect = (option: { label: string; value: string }) => {
    setSelectedDepts((prev) => {
      const isAlreadySelected = prev.some(
        (item) => item.value === option.value
      );

      if (isAlreadySelected) {
        // 이미 선택되어 있다면 배열에서 제거 (filter)
        return prev.filter((item) => item.value !== option.value);
      } else {
        // 선택되어 있지 않다면 배열에 추가
        return [...prev, option];
      }
    });
  };

  const handleRoleSelect = (option: { label: string; value: string }) => {
    setSelectedRoles((prev) => {
      const isAlreadySelected = prev.some(
        (item) => item.value === option.value
      );
      return isAlreadySelected
        ? prev.filter((item) => item.value !== option.value)
        : [...prev, option];
    });
  };

  return (
    <div className="p-10 max-w-3xl mx-auto space-y-12">
      <header>
        <h1 className="text-3xl font-bold mb-2">MultiSelect Component</h1>
        <p className="text-gray-500">
          다중 선택 컴포넌트의 사용 예시 및 데이터 바인딩 데모입니다.
        </p>
      </header>

      {/* 예제 1: 부서 선택 */}
      <section className="border p-6 rounded-xl shadow-sm bg-white dark:bg-slate-900">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Users className="text-blue-500" /> 부서 선택 예제
        </h2>

        <MultiSelect
          domainName="부서"
          domainIcon={<Tag size={16} className="text-gray-400" />}
          allOptions={DEPARTMENTS}
          selectedOptions={selectedDepts}
          selectHandler={handleDeptSelect}
        />

        {/* 상태 확인용 디버그 영역 */}
        <div className="mt-6 p-4 bg-gray-100 dark:bg-slate-800 rounded-lg">
          <p className="text-xs font-bold text-gray-500 mb-2 uppercase">
            Current State (JSON)
          </p>
          <pre className="text-sm text-slate-700 dark:text-slate-300 overflow-auto">
            {JSON.stringify(selectedDepts, null, 2)}
          </pre>
        </div>
      </section>

      {/* 예제 2: 권한 선택 (데이터가 적을 때) */}
      <section className="border p-6 rounded-xl shadow-sm bg-white dark:bg-slate-900">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Shield className="text-green-500" /> 권한(Role) 선택 예제
        </h2>

        <MultiSelect
          domainName="권한"
          domainIcon={<Shield size={16} className="text-gray-400" />}
          allOptions={ROLES}
          selectedOptions={selectedRoles}
          selectHandler={handleRoleSelect}
        />
      </section>
    </div>
  );
}
