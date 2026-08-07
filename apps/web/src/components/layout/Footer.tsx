import { APP_NAME } from '@/lib/constants'

export function Footer() {
  return (
    <footer className="border-t bg-background/80">
      <div className="flex flex-col gap-2 px-4 py-5 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <span>{APP_NAME}</span>
        <span>Projeto em desenvolvimento.</span>
      </div>
    </footer>
  )
}
