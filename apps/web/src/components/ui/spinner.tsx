import { cn } from '@/lib/utils'

interface SpinnerProps {
  className?: string
  label?: string
}

export function Spinner({ className, label = 'Carregando' }: SpinnerProps) {
  return (
    <span className="inline-flex items-center gap-2" role="status" aria-live="polite">
      <span
        className={cn('h-5 w-5 animate-spin rounded-full border-2 border-muted border-t-primary', className)}
        aria-hidden="true"
      />
      <span className="sr-only">{label}</span>
    </span>
  )
}
