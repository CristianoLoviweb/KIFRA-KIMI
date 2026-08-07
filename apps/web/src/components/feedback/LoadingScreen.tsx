import { APP_NAME } from '@/lib/constants'

import { Spinner } from '@/components/ui/spinner'

export function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4 text-center">
        <img src="/brand/logo-horizontal.png" alt={APP_NAME} className="h-12 w-auto" />
        <Spinner className="h-6 w-6" label="Carregando KIFRA" />
        <span className="text-sm text-muted-foreground">Carregando KIFRA…</span>
      </div>
    </div>
  )
}
