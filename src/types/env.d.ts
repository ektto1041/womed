// Vite `import.meta.env` 타입 정의.
// VITE_ 접두사 키만 클라이언트 번들에 주입되며, 이 인터페이스로 오타·누락을
// TypeScript 수준에서 감지한다. 실제 값은 `.env.local` (git ignore) 에서 제공.

/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FIREBASE_API_KEY: string
  readonly VITE_FIREBASE_AUTH_DOMAIN: string
  readonly VITE_FIREBASE_PROJECT_ID: string
  readonly VITE_FIREBASE_STORAGE_BUCKET: string
  readonly VITE_FIREBASE_MESSAGING_SENDER_ID: string
  readonly VITE_FIREBASE_APP_ID: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
