import { useContext } from 'react'
import { AppDispatchContext, AppStateContext } from '../context/appStateContext'

export function useAppState() {
  const ctx = useContext(AppStateContext)
  if (!ctx) throw new Error('useAppState must be used inside <AppStateProvider>')
  return ctx
}

export function useAppDispatch() {
  const ctx = useContext(AppDispatchContext)
  if (!ctx) throw new Error('useAppDispatch must be used inside <AppStateProvider>')
  return ctx
}
