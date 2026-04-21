import { useEffect, useReducer, type ReactNode } from 'react'
import {
  AppDispatchContext,
  AppStateContext,
  type AppAction,
  type AppState,
  type FontScale,
} from './appStateContext'

const FONT_SCALE_KEY = 'womed:fontScale'

function loadFontScale(): FontScale {
  if (typeof window === 'undefined') return 'normal'
  const stored = window.localStorage.getItem(FONT_SCALE_KEY)
  return stored === 'large' ? 'large' : 'normal'
}

function reducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'closeSplash':
      return { ...state, splashOpen: false }
    case 'toggleBgm':
      return { ...state, bgmPlaying: !state.bgmPlaying }
    case 'toggleFontScale':
      return {
        ...state,
        fontScale: state.fontScale === 'normal' ? 'large' : 'normal',
      }
  }
}

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, () => ({
    splashOpen: true,
    bgmPlaying: false,
    fontScale: loadFontScale(),
  }))

  useEffect(() => {
    window.localStorage.setItem(FONT_SCALE_KEY, state.fontScale)
  }, [state.fontScale])

  return (
    <AppStateContext.Provider value={state}>
      <AppDispatchContext.Provider value={dispatch}>{children}</AppDispatchContext.Provider>
    </AppStateContext.Provider>
  )
}
