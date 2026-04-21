# WOMED — Welcome tO My wEDding

한옥 야외 예식을 위한 **모바일 청첩장** 프로젝트.

## 커뮤니케이션

- 사용자와의 모든 대화는 **한국어**로 진행합니다.
- 코드 주석·커밋 메시지도 한국어를 기본으로 하되, 기술 용어(컴포넌트명·변수명·라이브러리명 등)는 영어를 유지합니다.

## 우선순위 · 문서 체계

프로젝트 결정사항은 아래 문서가 단일 출처(single source of truth)입니다. **코드 · 파일 · 제안은 모두 이 문서의 결정을 따릅니다.**

| 문서                                                                 | 역할                                                 |
| -------------------------------------------------------------------- | ---------------------------------------------------- |
| [.claude/docs/design.md](.claude/docs/design.md)                     | 기획 · 화면 구성 · 기능 목록 · 디자인 톤             |
| [.claude/docs/tech-stack.md](.claude/docs/tech-stack.md)             | 기술 스택 · 라이브러리 · 배포 · 초기 셋업 체크리스트 |
| [.claude/docs/conventions.md](.claude/docs/conventions.md)           | 코드 컨벤션 (barrel 파일 · 네이밍 · HMR 경계 등)     |
| [.claude/docs/tailwind-classes.md](.claude/docs/tailwind-classes.md) | 사용 중인 Tailwind 커스텀 토큰 · 유틸리티 레퍼런스   |
| [.claude/demo/README.md](.claude/demo/README.md)                     | 디자인 시안(a~f) · 레퍼런스 (확정 아님)              |

문서와 실제 코드가 어긋나면 **문서를 기준**으로 정렬합니다. 문서를 바꿔야 할 일이 생기면 구현에 앞서 먼저 갱신합니다.

`.claude/demo/` 의 시안들은 **탐색용 레퍼런스**일 뿐 확정된 디자인이 아닙니다. 특정 시안을 그대로 구현하지 말고, 문서(특히 design.md)의 결정과 "한지 질감 · 한옥 요소 절제 · 모던 미니멀 골격" 방향성에 맞춰 설계합니다.

## 프로젝트 핵심 제약 (빠른 요약)

문서의 결정을 축약한 것이며, 세부는 각 문서를 확인합니다.

- **뷰포트**: 320px 이상, 콘텐츠 최대폭 480px (바깥은 배경으로 처리)
- **지원 브라우저**: 최근 2년 이내 버전. IE 미지원
- **세로 고정 · 라이트 테마 고정** (가로모드 · 다크모드 미지원)
- **접근성**: 최소한 대응 (`alt`, `aria-label` 수준)
- **정적 배포** + Firebase(Firestore · Anonymous Auth · Hosting)
- **디자인 톤**: 모던 · 미니멀을 기본으로 하되, 한옥 · 전통 느낌을 절제해서 가미 (풀 전통 컨셉 아님)

## 기술 스택 요약

세부는 [tech-stack.md](.claude/docs/tech-stack.md) 참고.

- **Vite + React 18 + TypeScript**
- **Tailwind CSS** (스타일), **Framer Motion** (애니메이션 — 스크롤 연동·스플래시에 한정 사용)
- **Firebase Web SDK v9+** (modular import) · **react-hook-form + zod** (RSVP)
- **카카오맵 SDK** (지도) · AVIF/WebP + `<picture>` + `loading="lazy"` (이미지)
- **pnpm** + ESLint + Prettier · Node 20 LTS 이상

## 작업 방침

- **간결성 우선**: 청첩장은 일회성·단일 페이지 프로젝트. 과도한 추상화·레이어링·제네릭한 helper 는 피합니다.
- **코드 컨벤션**: [conventions.md](.claude/docs/conventions.md) 준수. 특히 **디렉토리별 `index.ts` 배럴 + 명시적 named export (와일드카드 금지)** 는 기본 원칙입니다.
- **Tailwind 클래스 문서화**: 코드에 새로운 Tailwind 클래스(커스텀 토큰·기본 유틸리티·임의 값 포함) 를 도입하면 [tailwind-classes.md](.claude/docs/tailwind-classes.md) 의 해당 카테고리 표에 같은 커밋 내에서 추가합니다. 이미 문서에 있는 클래스만 사용했다면 갱신 불필요.
- **YAGNI**: 회원가입/로그인·다국어·관리자 대시보드·PWA 오프라인 등은 명시적으로 제외. 필요 기능은 design.md 의 "기능 목록 (MVP)" 에만 한정합니다.
- **이미지**: 실제 사진이 들어올 때까지 `picsum.photos` placeholder 사용. 실사진 교체 시 AVIF/WebP 파이프라인 적용.
- **Framer Motion 숙련도**: 사용자가 숙련도가 낮으므로, CSS 로 가능한 애니메이션(단순 페이드·트랜지션·아코디언)은 CSS 로 처리하고, parallax-lite·스크롤 연동 등 꼭 필요한 곳에만 Framer Motion 사용.
- **한글 자간**: 국문 타이포는 자간을 넉넉히 둬야 분위기가 산다는 점 참고 (데모 시안들이 공통 적용).

## 디렉토리 구조

```
womed/
├── CLAUDE.md                 # 이 파일
├── .claude/
│   ├── docs/
│   │   ├── design.md         # 기획 (단일 출처)
│   │   └── tech-stack.md     # 기술 스택 (단일 출처)
│   └── demo/
│       ├── README.md
│       └── idea-{a,b,c,d,e,f}/index.html   # 탐색용 레퍼런스
└── (실제 구현 코드는 추후 추가 — Vite React 템플릿)
```
