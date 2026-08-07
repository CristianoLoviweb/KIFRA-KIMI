import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { ROUTES } from '@/routes/paths'

export function UnderDevelopmentPage() {
  return (
    <section className="flex w-full items-center justify-center">
      <div className="w-full max-w-xl rounded-xl border bg-card p-10 text-center shadow-sm">
        <span className="text-sm font-medium uppercase tracking-wide text-primary">Estrutura da plataforma</span>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">Em desenvolvimento</h1>
        <p className="mt-4 text-muted-foreground">
          Esta área representa a estrutura técnica do KIFRA. Nenhuma funcionalidade financeira está disponível nesta
          etapa.
        </p>
        <Button asChild className="mt-8">
          <Link to={ROUTES.dashboard}>Voltar ao Dashboard</Link>
        </Button>
      </div>
    </section>
  )
}
