import { useAppDispatch, useAppState } from '../hooks'

export function Splash() {
  const { splashOpen } = useAppState()
  const dispatch = useAppDispatch()

  if (!splashOpen) return null

  const handleOpen = () => {
    dispatch({ type: 'closeSplash' })
    dispatch({ type: 'toggleBgm' })
  }

  return (
    <button
      type="button"
      onClick={handleOpen}
      className="bg-paper-soft fixed inset-0 z-50 flex flex-col items-center justify-center gap-6 transition-opacity"
      aria-label="초대장 열기"
    >
      <span className="font-serif-en text-ink-3 text-sm tracking-[0.3em] uppercase">
        Touch to open
      </span>
      <span className="font-serif-kr text-ink text-xl">탭하여 초대장 열기</span>
    </button>
  )
}
