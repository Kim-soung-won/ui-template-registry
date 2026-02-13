/* * --------------------------------------------------------------------------------
 * 'use client'
 *
 * 이 페이지는 React Hook(useForm, useState)을 사용하므로
 * Next.js App Router 환경에서 반드시 Client Component로 선언해야 합니다.
 * -------------------------------------------------------------------------------- */
"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, SubmitHandler, FormProvider } from "react-hook-form";
import { z } from "zod";

/* * --------------------------------------------------------------------------------
 * 1. 컴포넌트 임포트
 * -------------------------------------------------------------------------------- */
import { FormInput } from "@we/ai-template";

/* * --------------------------------------------------------------------------------
 * 2. 문서 페이지용 유틸리티 컴포넌트
 *
 * 문서 페이지 자체의 가독성을 높이기 위한 헬퍼 컴포넌트입니다.
 * -------------------------------------------------------------------------------- */

const DocsHeader: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => (
  <div className="mb-10">
    <h1 className="text-4xl font-bold text-slate-900 mb-3">{title}</h1>
    <p className="text-lg text-slate-600">{description}</p>
  </div>
);

const DocsSection: React.FC<{
  title: string;
  description?: string;
  children: React.ReactNode;
}> = ({ title, description, children }) => (
  <section className="mb-12">
    <h2 className="text-2xl font-semibold text-slate-800 mb-2">{title}</h2>
    {description && <p className="text-slate-600 mb-4">{description}</p>}
    <div className="space-y-6">{children}</div>
  </section>
);

const CodePreview: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <pre className="bg-slate-800 text-slate-100 p-4 rounded-lg overflow-x-auto text-sm">
    <code>{children}</code>
  </pre>
);

const DemoContainer: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => <div className="p-6 border border-slate-200 rounded-lg">{children}</div>;

/* * --------------------------------------------------------------------------------
 * 3. Zod 스키마 및 타입 정의
 *
 * 폼 검증을 위한 스키마와 타입을 정의합니다.
 * -------------------------------------------------------------------------------- */

// 모든 예제에서 사용할 폼의 Zod 스키마
const FormSchema = z.object({
  // 텍스트 예제
  username: z.string().min(2, "사용자 이름은 2글자 이상이어야 합니다."),
  email: z.string().email("유효한 이메일 주소를 입력하세요."),
  age: z.coerce.number().min(18, "18세 이상이어야 합니다."),
  password: z.string().min(8, "비밀번호는 8자 이상이어야 합니다."),
  // Textarea 예제
  bio: z.string().max(200, "소개는 200자를 넘을 수 없습니다.").optional(),
  // Select 예제
  role: z.string().min(1, "역할을 선택해주세요."),
  // Checkbox 예제
  terms: z.boolean().refine((val) => val === true, {
    message: "약관에 동의해야 합니다.",
  }),
  // Radio 예제
  newsletter: z.string().min(1, "수신 빈도를 선택해주세요."),
  // Confirm 예제
  coupon: z.string().optional(),
  // Copy 예제
  copyLink: z.string().optional(),
  // File 예제
  profilePicture: z.any().optional(), // 파일 타입은 .any() 또는 .instanceof(File)
});

// Zod 스키마로부터 TypeScript 타입 추론
type FormValues = z.infer<typeof FormSchema>;

/* * --------------------------------------------------------------------------------
 * 4. 문서 페이지 메인 컴포넌트
 * -------------------------------------------------------------------------------- */
export default function FormInputDocsPage() {
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);

  // react-hook-form의 핵심 훅
  // <FormProvider>를 사용하여 모든 하위 예제 컴포넌트에
  // methods(control, errors 등)를 자동으로 전파합니다.
  const methods = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      username: "",
      email: "",
      age: undefined,
      password: "",
      bio: "",
      role: "", // select의 placeholder를 위해 빈 문자열로 설정
      terms: false,
      newsletter: "daily",
      coupon: "",
      copyLink: "https://example.com/invite-code",
      profilePicture: null,
    },
  });

  const {
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = methods;

  // 폼 제출 핸들러
  const onSubmit: SubmitHandler<FormValues> = (data) => {
    console.log("Form Submitted:", data);
    setSubmittedData(data);
  };

  // 실시간 폼 상태 모니터링
  const formData = watch();

  return (
    <div className="container mx-auto py-12 px-4">
      <DocsHeader
        title="FormInput 공통 컴포넌트"
        description="react-hook-form을 기반으로 폼 입력을 표준화하고 단순화하는 컴포넌트입니다."
      />

      {/* FormProvider로 전체 폼을 감싸면, 
        각 FormInput이 'control'과 'errors' prop을 자동으로 상속받을 수 있습니다.
        (단, 이 예제에서는 명시적으로 props를 전달하여 API 사용법을 보여줍니다.)
      */}
      <FormProvider {...methods}>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          {/* ---------------------------------------------------------- */}
          {/* 섹션 1: 기본 사용법 (Text & Password) */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="1. 기본 입력 (Text, Password, Email, Number)"
            description="가장 기본적인 텍스트 기반 입력 필드입니다. 'type' prop에 따라 HTML5의 기본 동작(예: type='email'의 이메일 유효성 검사)을 활용할 수 있습니다."
          >
            <DemoContainer>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormInput
                  type="text"
                  name="username"
                  label="사용자 이름"
                  placeholder="예: 홍길동"
                  control={control}
                  errors={errors}
                  required
                  description="최소 2글자 이상"
                />
                <FormInput
                  type="email"
                  name="email"
                  label="이메일"
                  placeholder="예: user@example.com"
                  control={control}
                  errors={errors}
                  required
                />
                <FormInput
                  type="number"
                  name="age"
                  label="나이"
                  placeholder="예: 20"
                  control={control}
                  errors={errors}
                  required
                />
                <FormInput
                  type="password"
                  name="password"
                  label="비밀번호"
                  placeholder="8자 이상 입력"
                  control={control}
                  errors={errors}
                  required
                  description="비밀번호 토글 아이콘이 자동 표시됩니다."
                />
              </div>
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="text"
  name="username"
  label="사용자 이름"
  placeholder="예: 홍길동"
  control={control}
  errors={errors}
  required
/>
<FormInput
  type="password"
  name="password"
  label="비밀번호"
  placeholder="8자 이상 입력"
  control={control}
  errors={errors}
  required
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 섹션 2: Textarea */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="2. 여러 줄 입력 (Textarea)"
            description="'type='textarea''로 설정하면 여러 줄 텍스트 입력이 가능합니다. 'rows' prop으로 기본 높이를 조절할 수 있습니다."
          >
            <DemoContainer>
              <FormInput
                type="textarea"
                name="bio"
                label="자기소개"
                placeholder="자신에 대해 간략히 소개해주세요..."
                control={control}
                errors={errors}
                rows={4}
                description="최대 200자"
              />
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="textarea"
  name="bio"
  label="자기소개"
  placeholder="자신에 대해 간략히 소개해주세요..."
  control={control}
  errors={errors}
  rows={4}
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 섹션 3: Select (선택 상자) */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="3. 선택 상자 (Select)"
            description="'type='select''로 설정하고 'options' 배열을 전달하여 드롭다운 메뉴를 생성합니다."
          >
            <DemoContainer>
              <FormInput
                type="select"
                name="role"
                label="역할 선택"
                control={control}
                errors={errors}
                required
                // placeholder를 표시하기 위한 옵션
                customPlaceholder={{
                  label: "역할을 선택해주세요",
                  value: "",
                  disabled: true,
                }}
                options={[
                  { label: "관리자", value: "ADMIN" },
                  { label: "사용자", value: "USER" },
                  { label: "게스트", value: "GUEST" },
                ]}
              />
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="select"
  name="role"
  label="역할 선택"
  control={control}
  errors={errors}
  required
  customPlaceholder={{
    label: "역할을 선택해주세요",
    value: "",
    disabled: true,
  }}
  options={[
    { label: "관리자", value: "ADMIN" },
    { label: "사용자", value: "USER" },
  ]}
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 섹션 4: Checkbox */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="4. 체크박스 (Checkbox)"
            description="'type='checkbox''로 설정하여 boolean 값을 제어합니다."
          >
            <DemoContainer>
              <FormInput
                type="checkbox"
                name="terms"
                label="약관 동의"
                // CheckInput은 label 대신 placeholder를 내부 라벨로 사용합니다.
                placeholder="이용약관 및 개인정보 처리방침에 동의합니다."
                control={control}
                errors={errors}
                required
              />
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="checkbox"
  name="terms"
  label="약관 동의"
  placeholder="이용약관에 동의합니다."
  control={control}
  errors={errors}
  required
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 섹션 5: Radio (라디오 버튼) */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="5. 라디오 버튼 (Radio)"
            description="'type='radio''로 설정하고 'options' 배열을 전달하여 라디오 버튼 그룹을 생성합니다."
          >
            <DemoContainer>
              <FormInput
                type="radio"
                name="newsletter"
                label="뉴스레터 수신 빈도"
                control={control}
                errors={errors}
                options={[
                  { label: "매일", value: "daily" },
                  { label: "매주", value: "weekly" },
                  { label: "매월", value: "monthly" },
                ]}
                required
              />
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="radio"
  name="newsletter"
  label="뉴스레터 수신 빈도"
  control={control}
  errors={errors}
  options={[
    { label: "매일", value: "daily" },
    { label: "매주", value: "weekly" },
    { label: "매월", value: "monthly" },
  ]}
  required
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 섹션 5: Confirm (확인 버튼 조합) */}
          {/* ---------------------------------------------------------- */}
          {/* ---------------------------------------------------------- */}
          {/* 섹션 6: Confirm (확인 버튼 조합) */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="6. 확인 버튼 입력 (Confirm)"
            description="'type='confirm''로 설정하면 입력 필드 옆에 확인 버튼이 생성됩니다. 'onConfirm' 콜백과 'btnChild' prop을 활용할 수 있습니다."
          >
            <DemoContainer>
              <FormInput
                type="confirm"
                name="coupon"
                label="쿠폰 코드"
                placeholder="쿠폰 코드를 입력하세요"
                control={control}
                errors={errors}
                onConfirm={() => {
                  alert("쿠폰 코드를 조회합니다!");
                }}
                btnChild={<span>코드 확인</span>}
              />
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="confirm"
  name="coupon"
  label="쿠폰 코드"
  placeholder="쿠폰 코드를 입력하세요"
  control={control}
  errors={errors}
  onConfirm={() => {
    alert("쿠폰 코드를 조회합니다!");
  }}
  btnChild={<span>코드 확인</span>}
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 섹션 6: Copy (복사 가능 입력) */}
          {/* ---------------------------------------------------------- */}
          {/* ---------------------------------------------------------- */}
          {/* 섹션 7: Copy (복사 가능 입력) */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="7. 복사 가능 입력 (Copy)"
            description="'type='copy''로 설정하면 입력 필드 내용 복사 버튼이 생성됩니다."
          >
            <DemoContainer>
              <FormInput
                type="copy"
                name="copyLink"
                label="초대 링크 복사"
                placeholder="복사할 링크가 표시됩니다"
                control={control}
                errors={errors}
                disabled // 보통 copy 타입은 사용자가 수정하지 못하게 disabled 또는 readOnly로 두는 경우가 많음
              />
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="copy"
  name="copyLink"
  label="초대 링크 복사"
  control={control}
  errors={errors}
  disabled
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 섹션 7: File (파일 업로드) */}
          {/* ---------------------------------------------------------- */}
          {/* ---------------------------------------------------------- */}
          {/* 섹션 8: File (파일 업로드) */}
          {/* ---------------------------------------------------------- */}
          <DocsSection
            title="8. 파일 업로드 (File)"
            description="'type='file''로 설정하면 내부적으로 'FileUploader' 컴포넌트를 렌더링합니다."
          >
            <DemoContainer>
              <FormInput
                type="file"
                name="profilePicture"
                label="프로필 사진"
                control={control}
                errors={errors}
              />
            </DemoContainer>
            <CodePreview>
              {`
<FormInput
  type="file"
  name="profilePicture"
  label="프로필 사진"
  control={control}
  errors={errors}
/>
`}
            </CodePreview>
          </DocsSection>

          {/* ---------------------------------------------------------- */}
          {/* 폼 제출 및 상태 모니터링 */}
          {/* ---------------------------------------------------------- */}
          <hr className="my-10" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold mb-4">폼 제출</h3>
              <button
                type="submit"
                className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                문서 폼 제출하기
              </button>

              {submittedData && (
                <div className="mt-6">
                  <h4 className="font-semibold">제출된 데이터:</h4>
                  <CodePreview>
                    {JSON.stringify(submittedData, null, 2)}
                  </CodePreview>
                </div>
              )}
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-4">
                실시간 폼 상태 (Watch)
              </h3>
              <CodePreview>{JSON.stringify(formData, null, 2)}</CodePreview>
            </div>
          </div>
        </form>
      </FormProvider>

      {/* ---------------------------------------------------------- */}
      {/* 섹션 8: 전체 Props API */}
      {/* ---------------------------------------------------------- */}
      {/* ---------------------------------------------------------- */}
      {/* 섹션 9: 전체 Props API */}
      {/* ---------------------------------------------------------- */}
      <DocsSection
        title="9. 전체 Props API"
        description="FormInput 컴포넌트가 받는 모든 props 목록입니다."
      >
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 border border-slate-200 rounded-lg">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  Prop
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  타입
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                  설명
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {/* 필수 Props */}
              <tr className="bg-sky-50">
                <td className="px-6 py-4 font-mono font-bold">name</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  (필수) react-hook-form에서 사용할 필드의 고유 이름입니다.
                </td>
              </tr>
              <tr className="bg-sky-50">
                <td className="px-6 py-4 font-mono font-bold">control</td>
                <td className="px-6 py-4 font-mono">Control&lt;any&gt;</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  (필수) useForm()에서 반환된 control 객체입니다.
                </td>
              </tr>
              {/* 주요 Props */}
              <tr>
                <td className="px-6 py-4 font-mono">type</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  입력 필드의 유형을 결정합니다. (예: &apos;text&apos;,
                  &apos;password&apos;, &apos;select&apos;,
                  &apos;textarea&apos;, &apos;checkbox&apos;,
                  &apos;confirm&apos;, &apos;copy&apos;, &apos;file&apos;,
                  &apos;hidden&apos;)
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">label</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  입력 필드 위에 표시될 라벨 텍스트입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">errors</td>
                <td className="px-6 py-4 font-mono">FieldErrors</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  useForm()의 formState.errors 객체입니다. 오류 메시지를
                  표시하는 데 사용됩니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">placeholder</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  입력 필드의 플레이스홀더 텍스트입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">required</td>
                <td className="px-6 py-4 font-mono">boolean</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  true일 경우 라벨 옆에 * (필수) 표시를 추가합니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">description</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  라벨 옆에 표시될 작은 도움말 텍스트입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">disabled</td>
                <td className="px-6 py-4 font-mono">boolean</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  입력 필드를 비활성화합니다.
                </td>
              </tr>
              {/* 타입별 Props */}
              <tr>
                <td className="px-6 py-4 font-mono">options</td>
                <td className="px-6 py-4 font-mono">Options[]</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  (type=&apos;select&apos; | &apos;radio&apos;) 선택 상자 및
                  라디오 버튼에 표시될 옵션 배열입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">customPlaceholder</td>
                <td className="px-6 py-4 font-mono">Options</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  (type=&apos;select&apos;) 옵션 목록 최상단에 표시될 비활성화된
                  플레이스홀더 옵션입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">rows</td>
                <td className="px-6 py-4 font-mono">number</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  (type=&apos;textarea&apos;) 텍스트 영역의 기본 줄
                  수(높이)입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">onConfirm</td>
                <td className="px-6 py-4 font-mono">() =&gt; void</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  (type=&apos;confirm&apos;) 확인 버튼 클릭 시 실행될 콜백
                  함수입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">btnChild</td>
                <td className="px-6 py-4 font-mono">React.ReactNode</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  (type=&apos;confirm&apos;) 확인 버튼 내부에 렌더링될 React
                  노드입니다. (기본값: &apos;조회&apos; 아이콘)
                </td>
              </tr>
              {/* 스타일링 Props */}
              <tr>
                <td className="px-6 py-4 font-mono">className</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  실제 input/select/textarea 요소에 적용될 CSS 클래스입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">containerClass</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  라벨과 입력을 감싸는 최상위 div에 적용될 CSS 클래스입니다.
                </td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-mono">labelClassName</td>
                <td className="px-6 py-4 font-mono">string</td>
                <td className="px-6 py-4 text-sm text-slate-700">
                  label 태그에 적용될 CSS 클래스입니다.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </DocsSection>
    </div>
  );
}
