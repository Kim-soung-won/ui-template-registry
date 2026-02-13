"use client";

import React, { useState, useEffect } from "react";
import { Shield, Activity, Globe } from "lucide-react";
import { TableHeadCellType, withEnhancedTable } from "@we/ai-template";

interface User {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "User" | "Guest";
  status: "Active" | "Inactive";
}
const UserTable = withEnhancedTable<User>({});

export default function ScrollableTablePage() {
  const [rows, setRows] = useState<User[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const tableHeadCells: TableHeadCellType[] = [
    { name: "name", label: "Name", sortable: true },
    { name: "email", label: "Email" },
    { name: "role", label: "Role" },
    { name: "status", label: "Status" },
  ];

  const renderCells = (row: User, cell: TableHeadCellType) => {
    switch (cell.name) {
      case "name":
        return (
          <div className="font-medium text-slate-800 dark:text-slate-100">
            {row.name}
          </div>
        );
      case "email":
        return (
          <div className="flex justify-center items-center gap-1.5 text-blue-500">
            <Globe size={14} />
            {row.email}
          </div>
        );
      case "role":
        return (
          <div className="flex justify-center items-center gap-1.5">
            {row.role === "Admin" ? (
              <Shield size={14} className="text-green-500" />
            ) : (
              <Activity size={14} className="text-slate-400" />
            )}
            {row.role}
          </div>
        );
      case "status":
        return (
          <span
            className={`px-2 py-0.5 rounded-full text-xs font-medium ${
              row.status === "Active"
                ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
            }`}
          >
            {row.status}
          </span>
        );
      default:
        return null;
    }
  };

  const handleSort = () => {
    console.log("Sort clicked!");
  };

  useEffect(() => {
    // 대용량 데이터 시뮬레이션
    setTimeout(() => {
      const mockUsers: User[] = [];
      for (let i = 1; i <= 5000; i++) {
        mockUsers.push({
          id: `user-${i}`,
          name: `User ${i} Name`,
          email: `user${i}@example.com`,
          role: i % 10 === 0 ? "Admin" : i % 3 === 0 ? "User" : "Guest",
          status: i % 2 === 0 ? "Active" : "Inactive",
        });
      }

      setRows(mockUsers);
      setIsLoading(false);
      setIsSuccess(true);
    }, 1000);
  }, []);

  return (
    <main className="container mx-auto p-4 md:p-8">
      <h1 className="text-3xl font-bold mb-6 text-slate-900 dark:text-slate-100">
        Infinite Scroll Table (Virtuoso)
      </h1>
      <p className="mb-4 text-slate-600 dark:text-slate-300">
        총 **{rows.length}**개의 라이브 데이터가 가상화(Virtualization)되어
        렌더링됩니다.
      </p>

      <UserTable
        scrollable={true}
        tableHeadCells={tableHeadCells}
        renderCells={renderCells}
        isLoading={isLoading}
        isSuccess={isSuccess}
        selectable={true}
        onRowClick={(row) => setSelectedId(row.id)}
        isRowSelected={(row) => row.id === selectedId}
        rows={rows}
        sortHandler={handleSort}
        sequence={true}
        height={600}
      />
    </main>
  );
}
