import type { ReactNode } from 'react'

export function MainContent({ children }: { children: ReactNode }) {
  return (
    <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-1">{children}</div>
    </main>
  )
}
