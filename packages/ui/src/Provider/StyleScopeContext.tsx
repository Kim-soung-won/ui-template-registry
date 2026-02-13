import { createContext, useContext, ReactNode } from "react";
import { CustomAlert } from "../Alert";
import { ToastProvider } from "../Toast";

const StyleScopeContext = createContext<string>("");

export const useStyleScope = () => useContext(StyleScopeContext);

/**
 * @param MFE 모듈에서 스타일 스코프를 지정하기 위한 Provider 컴포넌트
 * @param scope 스타일 스코프 문자열
 * @param children 하위 컴포넌트들
 * 그 외 Toast, CustomAlert 등 Packages/ui에서 제공하는 공통 Provider들을 포함합니다.
 */
export const WeAiTemplateProvider = ({
  scope,
  children,
}: {
  scope: string;
  children: ReactNode;
}) => {
  return (
    <StyleScopeContext.Provider value={scope}>
      <ToastProvider>
        <CustomAlert />
        {children}
      </ToastProvider>
    </StyleScopeContext.Provider>
  );
};
