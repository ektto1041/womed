# WOMED 초기 셋업 계획

Vite React-TS 프로젝트의 실제 기능 구현(RSVP 로직·지도 임베드·갤러리 라이트박스 등) **이전** 까지의 셋업 작업 계획입니다. 진행 현황은 [tech-stack.md 체크리스트](./tech-stack.md#초기-셋업-체크리스트-구현-시작-시) 가 최신 출처입니다. 이 문서는 **각 단계의 목적·산출물·검증 기준** 을 펼쳐서 설명합니다.

## 완료된 단계 (요약)

- **1단계** — `pnpm create vite` React+TS 템플릿. 버전은 Vite 6 / React 18.3 / TS 5.6 로 고정 (Node 22.9 제약)
- **2단계** — 런타임 6종 · 개발 5종 의존성 설치
- **3단계** — Tailwind v4 (`@tailwindcss/vite` 플러그인 + `@theme` 디자인 토큰) · Google Fonts 로드 · `index.html` 기본 메타
- **4단계** — Prettier + `prettier-plugin-tailwindcss` · `eslint-config-prettier` · `format` / `lint` 스크립트

---

## 남은 단계

### 5단계 · 폴더 구조 확정 + 템플릿 잔재 정리

**목적**: 파일을 어디에 둘지 먼저 정해두고, 섹션별 빈 컴포넌트로 전체 구조를 스켈레톤화.

**작업 항목**

- `src/` 아래 디렉토리 생성
  ```
  src/
  ├── sections/        # Hero, Greeting, Couple, Calendar, Map, RSVP, Account, Gallery, Footer
  ├── components/      # Splash, FloatingButtons, AccordionItem, Frame
  ├── lib/             # firebase.ts (6단계), kakao.ts (지도 구현 시), dday.ts
  ├── hooks/           # useBgm, useFontScale, useSplash
  ├── context/         # AppStateContext
  ├── types/
  └── assets/
  ```
- 섹션별 빈 컴포넌트 파일 생성 — 각각 `<section>` + 제목 placeholder 정도
- Vite 템플릿 잔재 정리
  - `src/App.css` 삭제 (Tailwind 로 대체)
  - `src/assets/react.svg`, `public/vite.svg` 삭제 (로고 불필요)
  - `src/App.tsx` 의 카운터 예제를 섹션 조립부로 교체
  - `README.md` 를 프로젝트 설명으로 교체

**산출물**

- 비어 있어도 각 섹션이 화면에 제목으로 나열되는 단일 스크롤 페이지
- 네이밍·파일 위치가 문서와 코드에서 일치

**검증**

- `pnpm dev` 기동 시 브라우저에서 섹션 제목들이 세로로 보임
- `pnpm lint` · `pnpm format:check` 통과

**메모 · `.gitkeep` 사용 이유**

- Git 은 **빈 디렉토리를 추적하지 않습니다**. `components/`, `lib/`, `hooks/`, `context/`, `types/` 는 5단계에서 내용물이 없지만, 6~7단계의 파일 위치를 미리 고정하기 위해 디렉토리만 먼저 만들어 둡니다.
- 각 디렉토리에 `.gitkeep` (관례적 빈 파일) 을 하나 두어 Git 이 디렉토리를 추적하게 합니다. 6단계에서 실제 파일(`Frame.tsx`, `AppStateContext.tsx` 등) 이 추가되면 해당 디렉토리의 `.gitkeep` 은 삭제합니다.
- `.gitkeep` 은 Git 의 공식 기능이 아니라 커뮤니티 관례이며, 이름 자체에 특별한 의미는 없습니다 (디렉토리에 파일 하나라도 있으면 됨).

---

### 6단계 · 레이아웃 · 전역 상태 스캐폴드

**목적**: 모바일 프레임(480px) + 전역 상태 3가지(BGM · 글씨 크기 · 스플래시) 의 뼈대 구축. 스플래시 터치 진입만 실제 동작시켜 BGM 자동재생 정책 우회 경로를 검증.

**작업 항목**

- `components/Frame.tsx` — 480px 중앙 정렬 컨테이너. 바깥 영역은 `--color-outside` 배경
- `context/AppStateContext.tsx` — `useReducer` 기반

  ```ts
  type State = {
    splashOpen: boolean
    bgmPlaying: boolean
    fontScale: 'normal' | 'large'
  }
  type Action = { type: 'closeSplash' } | { type: 'toggleBgm' } | { type: 'toggleFontScale' }
  ```

  - 초기값: `{ splashOpen: true, bgmPlaying: false, fontScale: 'normal' }`
  - `fontScale` 은 `localStorage` 에 저장 (hydration)

- `components/Splash.tsx` — 최상단 오버레이. 탭 시 `closeSplash` + `toggleBgm` 디스패치 (BGM 은 이후 실제 오디오 연결)
- `components/FloatingButtons.tsx` — UI 만 3개 버튼 (실제 동작은 추후 단계)
- `main.tsx` — `<AppStateProvider>` 로 `<App />` 감싸기

**산출물**

- 스플래시가 뜨고, 한 번 터치하면 본문으로 페이드 전환되는 동작
- 플로팅 3버튼이 화면 우하단에 떠 있음 (누르면 아직 아무 일 없음)
- 480px 이상 뷰포트에서 콘텐츠가 중앙 정렬됨

**검증**

- 크롬 DevTools 디바이스 모드 (375px · 420px · 1024px) 에서 레이아웃 확인
- 새로고침 → 스플래시 다시 보임 (세션 저장 없음)
- `fontScale` 토글 동작은 아직 구현 안 하더라도 상태 전환까진 검증

---

### 7단계 · Firebase 셋업 (코드 측)

**목적**: 사용자가 Firebase 콘솔에서 준비한 키를 코드로 연결. 익명 인증 훅 껍데기까지. RSVP 로직 자체는 기능 구현 단계에서.

**전제 조건** (사용자 작업)

- [Firebase 셋업 가이드](../guide/firebase-setup.md) 를 따라 프로젝트·Firestore(asia-northeast3)·Anonymous Auth·Hosting 활성화
- `.env.local` 에 6개 `VITE_FIREBASE_*` 키 기입 완료

**작업 항목**

- `src/lib/firebase.ts` — modular SDK 초기화

  ```ts
  import { initializeApp } from 'firebase/app'
  import { getFirestore } from 'firebase/firestore'
  import { getAuth } from 'firebase/auth'

  const firebaseConfig = {
    apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
    authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
    // ...
  }
  export const app = initializeApp(firebaseConfig)
  export const db = getFirestore(app)
  export const auth = getAuth(app)
  ```

- `src/types/env.d.ts` — `import.meta.env` 타입 정의
- `src/hooks/useAnonymousAuth.ts` — 페이지 로드 시 `signInAnonymously(auth)` 호출. 성공 시 `uid` 반환, 실패 시 조용히 무시 (RSVP 섹션에서만 사용자 안내)
- 환경변수 누락 시 개발 모드 콘솔 경고 (프로덕션 빌드는 그냥 진행)

**산출물**

- 페이지 진입 시 네트워크 탭에 `firestore.googleapis.com`, `identitytoolkit.googleapis.com` 호출 기록
- Firebase 콘솔 Authentication → 사용자 탭에 익명 uid 가 쌓이기 시작

**검증**

- `pnpm build` 통과 + 환경변수 치환 확인 (`dist/assets/*.js` 에 `apiKey` 포함)
- Firebase 콘솔에서 익명 로그인 카운트 증가 확인

---

### 8단계 · OG · HTML 메타 확정

**목적**: 카카오톡 등에 링크 공유될 때 썸네일이 뜨도록 Open Graph 메타 확정. 실제 값(og:image URL 등) 은 배포 도메인 확정 후 채움.

**작업 항목**

- `index.html` `<head>` 에 OG 메타 블록 추가
  - `og:type=website`
  - `og:site_name`
  - `og:title` — "지훈 ♥ 서연 · 결혼합니다" (예시, 실제 이름 확정 시 교체)
  - `og:description` — 날짜 · 장소 한 줄 요약
  - `og:image` — **절대 URL · 1200×630** (배포 도메인 확정 전에는 placeholder)
  - `og:image:width` / `og:image:height`
  - `og:locale=ko_KR`
  - Twitter Card (`twitter:card=summary_large_image`) 도 같이
- `favicon.svg` 교체 (기본 Vite 로고 제거)
- 문서 언어 (`<html lang="ko">`) · viewport · theme-color 최종 확인
- **메모**: 실제 `og:image` 는 스튜디오 사진 확정 후 1200×630 크롭본을 `public/og-image.jpg` 로 넣고 절대 URL 참조

**산출물**

- 카카오톡 · 트위터 · 메시지 앱 공유 프리뷰 대응
- 파비콘이 프로젝트 성격에 맞춰 변경됨 (임시로 작은 인장 모티프 SVG 등)

**검증**

- 배포 후 [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) · [Twitter Card Validator](https://cards-dev.twitter.com/validator) 로 확인
- 로컬에서는 [`opengraph.xyz`](https://www.opengraph.xyz) 등 외부 도구로 빠른 확인

---

## 셋업 범위 밖 (다음 단계)

셋업이 모두 끝나면 **기능 구현** 단계로 넘어갑니다. 별도 계획으로 다음을 다룰 예정:

- **Hero** — 100vh 풀블리드 이미지 + parallax-lite (Framer Motion `useScroll` / `useTransform`)
- **Greeting / Couple** — 정적 콘텐츠
- **Calendar** — 10월 3일 하이라이트 (date-fns 로 월 시작 요일 계산)
- **Map** — 카카오맵 SDK 임베드 (카카오맵 키 필요)
- **RSVP** — react-hook-form + zod 스키마 + Firestore 쓰기 + 마감일 처리
- **Account** — 아코디언 + `navigator.clipboard.writeText`
- **Gallery** — 썸네일 그리드 + 라이트박스 (Framer Motion 직접 구현 1차)
- **BGM** — 실제 오디오 연결 (재생 가능한 로열티프리 음원 확보 후)
- **FontScale** — `localStorage` 토글 · CSS 변수 `--font-scale` 동기화
- **ScrollJump** — 두 안 중 선택 (design.md 참고)
- **이미지 파이프라인** — AVIF/WebP 변환 스크립트 + `<picture>` 채택
- **배포** — `firebase init hosting` + `firebase deploy` · Firestore Rules 프로덕션 교체 · 도메인 연결
- **테스트** — 실기기(특히 카카오톡 인앱브라우저) QA
