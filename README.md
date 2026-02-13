# AI 제품 공용 Registry
http://10.1.2.181:8880/we/we-npm-registry  
http://10.1.2.181:8880/we/we-npm-registry/-/packages

### MonoRepo 구조
Template 사용법 Docs Project : /apps/docs/*  
Template Project : /packages/ui/*

### 명령어
```bash
# Registry 사용 문서 실행
npm run dev:docs

# 공용 Regisry 실행
npm run dev:ui

# 공용 Registry Build
npm run build:ui

# Package Version + 0.0.1
npm run version:ui

# Package 현재 버전 배포
npm run publish:ui
```

## Registry Install, 사용법
1. .npmrc 파일에 @we 경로의 Package 출처 명시


2. intall.  
`npm install we@ai-template`

> Mac Os 기준, http://gitlab.ifl.co.kr 경로 못읽음 이슈   
> * 시스템 설정 -> 세부사항 -> DNS -> DNS 서버 -> 10.1.2.181 추가
  
