import { useAppDispatch, useAppState } from '../hooks'

export function FloatingButtons() {
  const { bgmPlaying, fontScale } = useAppState()
  const dispatch = useAppDispatch()

  return (
    <div className="fixed right-4 bottom-6 z-40 flex flex-col gap-2">
      <button
        type="button"
        onClick={() => dispatch({ type: 'toggleBgm' })}
        className="bg-paper-deep text-ink flex h-11 w-11 items-center justify-center rounded-full shadow"
        aria-label={bgmPlaying ? 'BGM 일시정지' : 'BGM 재생'}
      >
        {bgmPlaying ? '⏸' : '▶'}
      </button>
      <button
        type="button"
        className="bg-paper-deep text-ink flex h-11 w-11 items-center justify-center rounded-full shadow"
        aria-label="맨 위로"
      >
        ↑
      </button>
      <button
        type="button"
        onClick={() => dispatch({ type: 'toggleFontScale' })}
        className="bg-paper-deep text-ink font-serif-kr flex h-11 w-11 items-center justify-center rounded-full text-sm shadow"
        aria-label={fontScale === 'normal' ? '글씨 크게' : '글씨 보통'}
      >
        {fontScale === 'normal' ? '가' : '가+'}
      </button>
    </div>
  )
}
