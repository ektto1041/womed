# Tailwind 클래스 레퍼런스

프로젝트에서 현재 사용 중인 Tailwind 유틸리티 클래스와 커스텀 토큰을 한눈에 정리합니다. Tailwind v4 기반이며, 디자인 토큰은 [`src/index.css`](../../src/index.css) 의 `@theme` 블록에 정의되어 있습니다.

## 커스텀 토큰

`@theme` 블록의 CSS 변수가 자동으로 Tailwind 유틸리티로 노출됩니다.

### 색상 (`--color-*`)

| 클래스                           | 값          | 의도                       |
| -------------------------------- | ----------- | -------------------------- |
| `bg-paper` / `text-paper`        | `#f3ead6`   | 기본 한지 배경             |
| `bg-paper-soft` / `text-paper-*` | `#f8f1de`   | 밝은 한지 변형             |
| `bg-paper-deep` / `text-paper-*` | `#ebe0c6`   | 깊은 한지 변형             |
| `text-ink` / `bg-ink`            | `#1a1610`   | 본문 먹색 (기본 전경)      |
| `text-ink-2/3/4` …               | 단계별 명도 | 제목·본문·캡션·비활성 단계 |
| `text-seal` / `bg-seal`          | `#9a2a2a`   | 인장 포인트                |
| `text-celadon` / `bg-celadon`    | `#5c7a6c`   | 청자 포인트                |
| `border-line` / `text-line`      | `#c8b88c`   | 얇은 구분선                |
| `bg-outside`                     | `#cdbc8e`   | 480px 밖 바깥 영역 배경    |

### 폰트 (`--font-*`)

| 클래스          | 패밀리                              | 용도                    |
| --------------- | ----------------------------------- | ----------------------- |
| `font-serif-kr` | Nanum Myeongjo, Gowun Batang        | 국문 세리프 (제목·본문) |
| `font-sans-kr`  | Gowun Batang, Nanum Myeongjo        | 국문 sans 대체          |
| `font-serif-en` | Cormorant Garamond (italic display) | 영문 장식·제목          |
| `font-mono`     | Space Mono                          | 숫자·악센트             |

### 스페이싱 (`--spacing-*`)

| 클래스                                    | 값      | 용도                  |
| ----------------------------------------- | ------- | --------------------- |
| `max-w-frame` / `w-frame` / `p-frame` ... | `480px` | 콘텐츠 프레임 최대 폭 |

> Tailwind v4 는 `--spacing-*` 토큰으로 `w-*`, `h-*`, `p-*`, `m-*`, `max-w-*` 등 모든 스페이싱 계열 유틸리티를 한 번에 생성합니다.

## 현재 사용 중인 기본 유틸리티

섹션 스텁(`src/sections/*.tsx`), App 레이아웃(`src/App.tsx`), 6단계 레이아웃 컴포넌트(`Frame`, `Splash`, `FloatingButtons`) 에서 사용한 클래스들.

### 레이아웃 · 플렉스박스

| 클래스            | CSS                       | 용도                                     |
| ----------------- | ------------------------- | ---------------------------------------- |
| `mx-auto`         | `margin-inline: auto`     | 프레임 가로 중앙 정렬                    |
| `max-w-frame`     | `max-width: 480px`        | 콘텐츠 최대 폭 제한                      |
| `min-h-svh`       | `min-height: 100svh`      | 프레임 최소 높이(주소창 고려한 small vh) |
| `flex`            | `display: flex`           | 플렉스 컨테이너                          |
| `flex-col`        | `flex-direction: column`  | 세로 정렬                                |
| `items-center`    | `align-items: center`     | 교차축 가운데                            |
| `justify-center`  | `justify-content: center` | 주축 가운데                              |
| `gap-2` / `gap-6` | `gap: 0.5rem` / `1.5rem`  | 자식 간 간격                             |

### 포지션 · z-index

| 클래스     | CSS                        | 용도                                 |
| ---------- | -------------------------- | ------------------------------------ |
| `fixed`    | `position: fixed`          | 스플래시·플로팅 버튼 고정            |
| `inset-0`  | `top/right/bottom/left: 0` | 뷰포트 꽉 채우기 (스플래시 오버레이) |
| `right-4`  | `right: 1rem`              | 플로팅 버튼 우측 여백                |
| `bottom-6` | `bottom: 1.5rem`           | 플로팅 버튼 하단 여백                |
| `z-40`     | `z-index: 40`              | 플로팅 버튼 (본문 위)                |
| `z-50`     | `z-index: 50`              | 스플래시 (플로팅보다 위)             |

### 사이즈

| 클래스          | CSS                            | 용도                         |
| --------------- | ------------------------------ | ---------------------------- |
| `h-11` / `w-11` | `height/width: 2.75rem` (44px) | 플로팅 버튼 터치 타겟 최소치 |

### 섹션 여백

| 클래스  | CSS                          | 용도                               |
| ------- | ---------------------------- | ---------------------------------- |
| `py-16` | `padding-block: 4rem` (64px) | 섹션 상하 여백 (스텁 단계 임시 값) |

### 타이포그래피

| 클래스             | CSS                                         | 용도                    |
| ------------------ | ------------------------------------------- | ----------------------- |
| `text-center`      | `text-align: center`                        | 가운데 정렬             |
| `text-sm`          | `font-size: 0.875rem; line-height: 1.25rem` | 보조 문구               |
| `text-xl`          | `font-size: 1.25rem; line-height: 1.75rem`  | 스플래시 국문 문구      |
| `text-2xl`         | `font-size: 1.5rem; line-height: 2rem`      | 스텁용 섹션 제목 크기   |
| `uppercase`        | `text-transform: uppercase`                 | 영문 장식 문구 대문자화 |
| `tracking-[0.3em]` | `letter-spacing: 0.3em`                     | 영문 장식 자간(임의 값) |
| `font-serif-kr`    | 커스텀 토큰                                 | 국문 세리프             |
| `font-serif-en`    | 커스텀 토큰                                 | 영문 장식 (Cormorant)   |

### 배경 · 전경

| 클래스          | CSS                                         | 용도                   |
| --------------- | ------------------------------------------- | ---------------------- |
| `bg-paper`      | `background-color: var(--color-paper)`      | 프레임 내부 한지 배경  |
| `bg-paper-soft` | `background-color: var(--color-paper-soft)` | 스플래시 오버레이 배경 |
| `bg-paper-deep` | `background-color: var(--color-paper-deep)` | 플로팅 버튼 배경       |
| `text-ink`      | `color: var(--color-ink)`                   | 기본 먹색 전경         |
| `text-ink-3`    | `color: var(--color-ink-3)`                 | 보조 문구 (명도 낮춤)  |

### 형태 · 효과

| 클래스               | CSS                            | 용도                             |
| -------------------- | ------------------------------ | -------------------------------- |
| `rounded-full`       | `border-radius: 9999px`        | 원형 플로팅 버튼                 |
| `shadow`             | 기본 `box-shadow`              | 플로팅 버튼 입체감               |
| `transition-opacity` | `transition-property: opacity` | 스플래시 페이드 (추후 상태 전이) |

> **임의 값 사용 메모**: `tracking-[0.3em]` 은 토큰화하지 않은 임의(arbitrary) 값입니다. 동일 자간이 2회 이상 재사용되면 `--tracking-*` 토큰을 `@theme` 에 추가해 일반 유틸리티로 승격합니다.

## 네이밍 규칙

- **커스텀 토큰은 의미(semantic) 기반**: 색상은 `seal`, `celadon`, `paper`, `ink` 처럼 **역할**을 나타내고 값(`#9a2a2a`) 을 그대로 쓰지 않습니다. 토큰 값을 바꿔도 의미는 유지됩니다.
- **수치 리터럴보다 토큰 우선**: `max-w-[480px]` 대신 `max-w-frame`. 값이 바뀌면 한 곳만 수정합니다.
- **v4 `@theme` 원칙**: 새 토큰은 `src/index.css` 의 `@theme` 블록에 추가합니다. `tailwind.config.js` 는 없습니다.

## 참고

- [Tailwind v4 테마 변수 문서](https://tailwindcss.com/docs/theme)
- [tech-stack.md §3 스타일링](./tech-stack.md#3-스타일링)
