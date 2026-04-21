# 코드 컨벤션

프로젝트 전반에 적용되는 코드 구조·스타일 규칙. `design.md` / `tech-stack.md` 가 "무엇을 만드느냐" 라면, 이 문서는 "어떻게 구성하느냐" 입니다.

## Barrel 파일 (디렉토리별 `index.ts`)

`src/` 아래 각 디렉토리는 **배럴 파일(`index.ts`)** 을 두어 외부 소비자가 그 디렉토리를 한 줄 import 로 사용할 수 있게 합니다.

### 규칙

- **모든 공개 심볼은 배럴 파일의 명시적 named export 로 노출**합니다.
- **와일드카드(`export *`) 는 금지합니다.** 내보내는 이름이 파일만 읽고는 드러나지 않고, 내부 리팩터링이 공개 API 를 의도치 않게 바꿀 수 있기 때문입니다. 또한 Tree-shaking·IDE 자동 완성·타입 재수출(`export type`) 명시성에도 불리합니다.
- 외부에서 쓰지 않는 내부 구현(예: reducer, 상수) 은 배럴에 싣지 않습니다. 공개 API 와 구현 경계를 배럴이 표시합니다.
- 같은 모듈 안에서 내부 파일끼리 참조할 때는 **배럴을 거치지 않고 파일을 직접 import** 합니다 (순환 import 회피).

### 예시

```ts
// src/components/index.ts — OK
export { Frame } from './Frame'
export { Splash } from './Splash'
export { FloatingButtons } from './FloatingButtons'

// src/components/index.ts — 금지
export * from './Frame' // ❌ 어떤 심볼이 나가는지 불명확
```

```ts
// 외부 소비 — 배럴을 통해 한 줄
import { Frame, Splash, FloatingButtons } from './components'

// 같은 모듈 내부 파일끼리 — 파일 직접 참조
// src/context/AppStateProvider.tsx
import { AppStateContext } from './appStateContext'
```

### 타입 재수출

타입은 `export type` 키워드를 붙여 명시합니다.

```ts
// src/context/index.ts
export { AppStateContext, type AppState, type AppAction } from './appStateContext'
```

### HMR / react-refresh 경계

React 컴포넌트 파일에서는 컴포넌트 외 심볼(Context 객체·훅·상수 등) 을 함께 export 하지 않습니다. `react-refresh/only-export-components` 규칙 위반이며 빠른 새로고침이 깨집니다. Context 정의(`createContext`) 와 Provider 컴포넌트는 **다른 파일로 분리**합니다.

예: `context/appStateContext.ts` (타입·Context 객체) / `context/AppStateProvider.tsx` (Provider 컴포넌트).

## 파일·디렉토리 네이밍

- **React 컴포넌트 파일**: `PascalCase.tsx` (예: `Frame.tsx`, `AppStateProvider.tsx`)
- **훅·유틸·순수 TS 모듈**: `camelCase.ts` (예: `useAppState.ts`, `appStateContext.ts`, `firebase.ts`)
- **디렉토리명**: 복수형 소문자 (예: `components/`, `sections/`, `hooks/`)
- **배럴**: 항상 `index.ts` (확장자 `.tsx` 금지 — 배럴 자체에 JSX 를 둘 일 없음)

## 관련 문서

- [tech-stack.md](./tech-stack.md) — 기술 스택 · 버전 고정 사유
- [tailwind-classes.md](./tailwind-classes.md) — 사용 중인 Tailwind 클래스
- [setup-plan.md](./setup-plan.md) — 초기 셋업 단계
