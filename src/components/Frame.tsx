import type { ReactNode } from 'react'

export function Frame({ children }: { children: ReactNode }) {
  return <div className="bg-paper max-w-frame mx-auto min-h-svh">{children}</div>
}
