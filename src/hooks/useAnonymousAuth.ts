// 페이지 진입 시 Firebase 익명 로그인을 수행하는 훅.
// - 목적: RSVP 섹션에서 Firestore 쓰기 규칙이 `request.auth != null` 을 요구하므로,
//   사용자가 폼에 도달하기 전에 미리 익명 세션을 만들어 둔다.
// - 익명 계정은 브라우저(IndexedDB) 에 세션이 남아 재방문 시 동일 uid 를 재사용.

import { onAuthStateChanged, signInAnonymously } from 'firebase/auth'
import { useEffect, useState } from 'react'
import { auth } from '../lib/firebase'

type AnonymousAuthState = {
  uid: string | null
  status: 'idle' | 'loading' | 'ready' | 'error'
  error: Error | null
}

export function useAnonymousAuth(): AnonymousAuthState {
  const [state, setState] = useState<AnonymousAuthState>({
    uid: null,
    status: 'loading',
    error: null,
  })

  useEffect(() => {
    // onAuthStateChanged 는 기존 세션 복원도 포착하므로, signInAnonymously 호출
    // 결과를 기다리지 않고도 uid 가 준비되는 즉시 상태를 반영할 수 있다.
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) {
        setState({ uid: user.uid, status: 'ready', error: null })
      }
    })

    // 실패는 조용히 기록만 — 전체 페이지를 막지 않는다.
    // RSVP 섹션에서 uid 가 없으면 거기서 사용자에게 재시도 안내를 제공할 예정 (향후 단계).
    signInAnonymously(auth).catch((err: unknown) => {
      const error = err instanceof Error ? err : new Error(String(err))
      if (import.meta.env.DEV) {
        console.warn('[useAnonymousAuth] 익명 로그인 실패:', error.message)
      }
      setState({ uid: null, status: 'error', error })
    })

    return () => unsub()
  }, [])

  return state
}
