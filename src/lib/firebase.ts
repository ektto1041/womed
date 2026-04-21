// Firebase Web SDK 초기화 진입점.
// - modular import: 트리 쉐이킹을 위해 `firebase/app`, `firebase/auth`, `firebase/firestore`
//   각각의 서브패스만 사용 (`firebase` 단일 루트 import 금지)
// - 키는 `.env.local` 의 VITE_FIREBASE_* 에서 주입되며, Vite 가 빌드 타임에 문자열로 치환

import { initializeApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Firebase 콘솔 → 프로젝트 설정 → 내 앱 → SDK 구성에서 복사한 6개 키.
// apiKey 가 공개돼도 위험하지 않음 — 실제 접근 제어는 Firestore Rules / Auth 가 담당.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// .env.local 누락 조기 감지 — dev 에서만 경고하고, 프로덕션 빌드는 그대로 진행해
// 운영 상황을 덮어쓰지 않도록 한다 (setup-plan.md 7단계 참고).
if (import.meta.env.DEV) {
  const missing = Object.entries(firebaseConfig)
    .filter(([, v]) => !v)
    .map(([k]) => k)
  if (missing.length > 0) {
    console.warn(`[firebase] .env.local 에 누락된 키가 있습니다: ${missing.join(', ')}`)
  }
}

// 모듈 로드 시 1회 초기화. 다른 모듈은 여기서 export 된 인스턴스를 재사용한다
// (동일 앱을 여러 번 initializeApp 하면 Firebase 가 경고를 던짐).
export const app = initializeApp(firebaseConfig)
export const db = getFirestore(app)
export const auth = getAuth(app)
