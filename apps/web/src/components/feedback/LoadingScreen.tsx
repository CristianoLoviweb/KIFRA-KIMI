export function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background" role="status" aria-live="polite">
      <div className="flex flex-col items-center gap-4">
        <span className="h-10 w-10 animate-spin rounded-full border-2 border-muted border-t-primary" aria-hidden="true" />
        <span className="text-sm text-muted-foreground">Carregando KIFRA…</span>
      </div>
    </div>
  )
}
