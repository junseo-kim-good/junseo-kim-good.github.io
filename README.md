# 개발자 포트폴리오

GitHub Pages에 배포하기 위한 React + Vite + TypeScript 기반 개발자 포트폴리오입니다.

## 시작하기

```bash
npm install
npm run dev
```

## 콘텐츠 수정

포트폴리오에 표시되는 이름, 소개, 프로젝트, 링크는 `src/data/portfolio.ts`에서 수정합니다.

## 배포

GitHub 저장소 이름을 `yourname.github.io` 형태로 만들고 `main` 브랜치에 푸시한 뒤, 저장소 설정의 Pages Source를 `GitHub Actions`로 선택합니다.

프로젝트 페이지로 배포하려면 `vite.config.ts`에 `base: '/저장소이름/'`을 추가하거나 수정하세요.

```bash
npm run build
```
