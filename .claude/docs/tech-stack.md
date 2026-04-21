# WOMED 기술 스택

design.md 기반 확정 기술 스택.

## 요구사항 요약 (design.md 에서 파생)

- **단일 페이지** (SPA 라우팅 불필요, 섹션 스크롤)
- **정적 배포**
- Firebase (Firestore + 익명 인증) 로 RSVP 저장
- OG 태그 필수 (카카오톡 공유 썸네일)
- 히어로 이미지 스크롤 연동 효과 (parallax-lite), 스플래시 페이드 전환
- 모던 · 미니멀 디자인 톤
- WebP/AVIF `<picture>`, lazy-load
- 카카오맵 또는 네이버지도 임베드
- 달력 뷰, D-day, BGM, 아코디언, 라이트박스, localStorage 설정 저장

---

## 1. 빌드 도구 & 프레임워크

**Vite + React + TypeScript**

- **Vite**: dev 서버 빠름, 빌드 단순. `npm create vite@latest` 로 시작
- **React**: 사용자 지정 조건
- OG 태그는 `index.html <meta>` 로 해결되므로 Next.js/Astro 같은 SSG 불필요
- 단일 페이지 + 정적 배포 + 주니어 = Vite 가 가장 간결

## 2. 언어

**TypeScript**

- 컴포넌트 props, Firestore 문서 스키마, 이벤트 핸들러 타입 체크
- 사용자 TS 경험 있음

## 3. 스타일링

**Tailwind CSS**

- 모던 · 미니멀 톤에 적합
- 반응형 (`sm:`, `md:`) 단순, 다크모드·가로모드 미지원이라 variant 고민 적음
- 사용자 Tailwind 경험 없음 — 클래스명 암기는 Claude Code 지원으로 커버
- 실제 사용 중인 커스텀 토큰·유틸리티 목록은 [tailwind-classes.md](./tailwind-classes.md) 참고

## 4. 애니메이션

**Framer Motion (motion/react)**

- 스플래시 페이드·스케일, 히어로 parallax-lite, 아코디언, 라이트박스 공통 처리
- `whileInView`, `useScroll`, `useTransform` 으로 스크롤 연동 단순
- **개발 메모**: 사용자 Framer Motion 숙련도 낮음 → 실 적용 시점에 기초 개념(Motion component, variants, `useScroll/useTransform`) 선학습 필요. 학습 부담을 줄이려면 CSS 로 되는 것(단순 페이드·아코디언 등)은 CSS 로 처리하고, parallax-lite 같은 스크롤 연동에만 제한 사용

## 5. 상태 관리

**React Context + useReducer (or useState)**

- 전역 상태 3가지: BGM 재생 여부 / 글씨 크기 / 스플래시 열림 여부
- 외부 라이브러리 불필요

## 6. 폼 관리 (RSVP)

**react-hook-form + zod**

- zod 스키마로 TypeScript 타입 자동 생성
- Firestore 쓰기 전 검증까지 동일 스키마 재사용

## 7. Firebase

**Firebase Web SDK v9+ (modular)**

- `firebase/app`, `firebase/firestore`, `firebase/auth` 만 import (트리 쉐이킹)
- **Firestore Rules** 로 RSVP 쓰기 제한: 익명 인증 유저만, 필드 스키마 검증
- **프로젝트 개설 필요** (초기 작업 항목)

## 8. 지도

**카카오맵 JavaScript SDK (embed)**

- 한국 하객 기준 앱 설치율·지리 정확도 최고
- API 키 발급 필요 (무료 티어 충분)
- 네이버지도도 동등 품질 — 실제 식장 위치 확정 시 둘 중 최종 결정

## 9. 라이트박스 (갤러리)

**Framer Motion + 직접 구현 (1차 시도)**

- Framer Motion 이미 채택 → 추가 의존성 0
- 10~20장이면 구현 난이도 낮음
- 스와이프 품질 부족 시 `yet-another-react-lightbox` 로 교체

## 10. 달력 뷰

**직접 구현**

- 고정된 한 달만 표시, 특정 날짜 하이라이트 (로직 10~20줄)
- `date-fns` 경량 보조 (선택)

## 11. 이미지 최적화

- **포맷 변환**: 원본 → AVIF/WebP 빌드 타임 일괄 처리 (`squoosh-cli` 또는 로컬 스크립트)
- **반응형 `<picture>`**: 1x/2x 수동 제공
- **lazy-load**: `<img loading="lazy">` 네이티브 속성

## 12. SEO · OG 태그

**`index.html` 정적 `<meta>` 삽입**

- 단일 페이지 + 정적 배포라 SSR/SSG 불필요
- 카카오톡 프리뷰는 og:image, og:title, og:description 3종으로 충분
- **og:image 는 절대 URL + 1200×630** 권장

## 13. 호스팅

**Firebase Hosting**

- Firebase 통합 운영 (Firestore + Auth + Hosting 한 프로젝트)
- `firebase deploy` 한 줄
- 무료(Spark) 티어: **월 10GB 전송 + 10GB 저장** — 200명 규모에서 충분 (예상 5~8GB)
- 커스텀 도메인 연결 쉬움
- **백업 플랜**: 트래픽 우려 시 Cloudflare Pages(무제한) 또는 Vercel Hobby(월 100GB) 로 이전 가능. 정적 빌드 산출물(`dist/`) 만 옮기면 되므로 전환 비용 낮음

## 14. 패키지 매니저 · 개발 도구

- **패키지 매니저**: **pnpm**
- **린팅**: ESLint (Vite 기본 포함) + `eslint-plugin-react-hooks`
- **포맷팅**: Prettier
- **Git 훅**: 현 단계 생략. 추후 필요 시 husky + lint-staged 도입
- **Node 버전**: 20 LTS 이상

## 15. 테스트 / 분석

- **테스트**: 미적용 (실기기 수동 QA 만 진행)
- **분석(GA, Firebase Analytics)**: 미적용

---

## 📦 최종 스택 한눈에 (실제 설치 버전)

| 계층          | 선택                                       | 버전       |
| ------------- | ------------------------------------------ | ---------- |
| 빌드          | Vite                                       | **6.4**    |
| 언어          | TypeScript                                 | **5.6**    |
| UI            | React                                      | **18.3**   |
| 스타일        | Tailwind CSS (+ `@tailwindcss/vite`)       | **4.2**    |
| 애니메이션    | Framer Motion                              | **12.38**  |
| 상태          | React Context + useReducer                 | —          |
| 폼            | react-hook-form + zod                      | 7.72 / 4.3 |
| 백엔드        | Firebase Web SDK (modular)                 | **12.12**  |
| 지도          | 카카오맵 SDK (or 네이버지도)               | 미설치     |
| 라이트박스    | Framer Motion 직접 구현 (1차)              | —          |
| 달력          | 직접 구현 + date-fns                       | 4.1        |
| 이미지        | AVIF/WebP + `<picture>` + `loading="lazy"` | —          |
| SEO           | `index.html` 정적 meta                     | —          |
| 호스팅        | Firebase Hosting                           | —          |
| 패키지 매니저 | pnpm                                       | 10.27      |
| 린트/포맷     | ESLint + Prettier + eslint-config-prettier | 9.39 / 3.8 |
| Node          | 22.9 (현재 개발 머신)                      | —          |

### 버전 고정 사유 (2026-04 기준)

현재 개발 머신의 Node **22.9** 가 Vite 8 의 요구사항(22.12+) 미만이라, 한 세대 전 안정 버전인 **Vite 6 + React 18 + TS 5.6** 조합으로 고정했습니다. 기능적으로는 무관하며, 추후 Node 22.12+ LTS 로 업그레이드 후 다음 세대(Vite 7/8 + React 19 + TS 5.8/6) 로 이전 가능합니다.

**Tailwind 는 v4** 로 채택 (Vite 플러그인 방식). postcss / autoprefixer 별도 설치 불필요. v3 의 `tailwind.config.js` 대신 CSS 파일 안에서 `@theme` 블록으로 디자인 토큰을 정의합니다.

---

## 초기 셋업 체크리스트 (구현 시작 시)

- [x] **1단계 · 프로젝트 초기화** — `pnpm create vite` React+TS 템플릿 (Vite 6 / React 18.3 / TS 5.6 로 고정)
- [x] **2단계 · 의존성 설치** — 런타임 6종(firebase · framer-motion · react-hook-form · zod · @hookform/resolvers · date-fns) + 개발 5종(tailwindcss · @tailwindcss/vite · prettier · prettier-plugin-tailwindcss · eslint-config-prettier)
- [ ] **3단계 · Tailwind 설정** — Vite 플러그인 등록 + `@theme` 디자인 토큰 + 폰트 로딩 + `.frame` 유틸리티
- [ ] **4단계 · 코드 스타일 · 린트** — `.prettierrc` + ESLint ↔ Prettier 통합
- [ ] **5단계 · 폴더 구조 확정** — `sections/`, `components/`, `lib/`, `hooks/`, `context/` 등
- [ ] **6단계 · 레이아웃 · 전역 상태 스캐폴드** — `<Frame>` · `AppStateContext` · `<FloatingButtons>` 스켈레톤 · 스플래시 터치 진입
- [ ] **7단계 · Firebase 셋업** — `.env.local` · `src/lib/firebase.ts` · `useAnonymousAuth` 훅 껍데기
- [ ] **8단계 · OG · HTML 메타** — `index.html` meta 플레이스홀더 + `lang="ko"` + viewport 확정
- [ ] **사용자 작업 (병행)** — Firebase 콘솔 세팅 ([가이드](../guide/firebase-setup.md)) · 카카오맵 키 ([가이드](../guide/kakao-map-setup.md))
