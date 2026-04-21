import { createContext, type Dispatch } from 'react'

export type FontScale = 'normal' | 'large'

export type AppState = {
  splashOpen: boolean
  bgmPlaying: boolean
  fontScale: FontScale
}

export type AppAction =
  | { type: 'closeSplash' }
  | { type: 'toggleBgm' }
  | { type: 'toggleFontScale' }

export const AppStateContext = createContext<AppState | null>(null)
export const AppDispatchContext = createContext<Dispatch<AppAction> | null>(null)
