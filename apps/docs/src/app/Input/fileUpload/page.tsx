"use client";

import React, { useState } from "react";
import { FileUploader } from "@we/ai-template";
import type { FileType } from "@we/ai-template"; // (타입 import 가정)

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
  /* FileUploader는 너비를 꽉 채우는 경우가 많으므로 flex 속성을 제거합니다. */
  return (
    <div className="border border-slate-200 dark:border-slate-700 rounded-lg p-6 mt-4">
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
export default function FileUploaderDocsPage() {
  /* * [데모]
   * onFileUpload 콜백을 통해 반환된 파일 목록을 저장하기 위한 상태입니다.
   */
  const [uploadedFiles, setUploadedFiles] = useState<FileType[]>([]);

  const fileUploaderApi = [
    {
      prop: "onFileUpload",
      type: "(files: FileType[]) => void",
      default: "-",
      desc: "파일이 추가되거나 제거될 때, 업데이트된 전체 파일 목록(FileType 배열)을 반환하는 콜백 함수입니다.",
    },
    {
      prop: "showPreview",
      type: "boolean",
      default: "true",
      desc: "파일 업로드 시 하단에 파일 미리보기 목록을 표시할지 여부를 결정합니다.",
    },
  ];

  return (
    <main className="max-w-6xl mx-auto p-4 md:p-8">
      {/* 1. Header */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
          File Uploader
        </h1>
        <p className="mt-2 text-lg text-slate-600 dark:text-slate-400">
          드래그 앤 드롭 또는 클릭으로 파일을 업로드하고 미리보기를 제공하는
          컴포넌트입니다.
        </p>
      </section>

      {/* 2. Basic Usage */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Basic Usage
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          컴포넌트를 렌더링하고 `onFileUpload` 콜백을 `useState`의 setter 함수에
          연결하여 업로드된 파일 목록을 관리합니다.
        </p>
        <PreviewBox>
          <FileUploader
            onFileUpload={(files) => setUploadedFiles(files)}
            showPreview={true}
          />
        </PreviewBox>

        {/* [데모] onFileUpload 콜백으로 받은 상태를 표시 */}
        <div className="mt-4 p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
          <h4 className="font-semibold text-slate-900 dark:text-slate-100">
            Current State (Uploaded Files: {uploadedFiles.length})
          </h4>
          <ul className="list-disc list-inside text-sm text-slate-700 dark:text-slate-300 mt-2">
            {uploadedFiles.length > 0 ? (
              uploadedFiles.map((file) => (
                <li key={file.name}>
                  {file.name} (
                  <span className="font-mono">{file.formattedSize}</span>)
                </li>
              ))
            ) : (
              <li>No files uploaded.</li>
            )}
          </ul>
        </div>
      </section>

      {/* 3. Without Preview */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          Without Preview
        </h2>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          `showPreview={false}` prop을 전달하면, 파일이 업로드된 후에도 미리보기
          영역이 나타나지 않습니다. `onFileUpload` 콜백은 여전히 동작합니다.
        </p>
        <PreviewBox>
          <FileUploader onFileUpload={() => {}} showPreview={false} />
        </PreviewBox>
      </section>

      {/* 4. API Reference */}
      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">
          API Reference
        </h2>
        <ApiTable data={fileUploaderApi} />
      </section>
    </main>
  );
}
