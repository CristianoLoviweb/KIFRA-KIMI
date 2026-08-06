import { Link } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import { APP_NAME, APP_TAGLINE, APP_VERSION } from '@/lib/constants'
import { ROUTES } from '@/routes/paths'

export function HomePage() {
  return (
    <section className="flex w-full items-center justify-center">
      <div className="w-full max-w-2xl rounded-xl border bg-card p-10 text-center shadow-sm">
        <img src="/brand/logo-horizontal.png" alt={APP_NAME} className="mx-auto h-14 w-auto" />
        <p className="mt-4 text-sm font-medium text-primary">{APP_TAGLINE}</p>
        <h1 className="mt-6 text-3xl font-semibold tracking-tight">Fundação da plataforma</h1>
        <p className="mt-3 text-muted-foreground">Projeto em desenvolvimento.</p>
        <p className="mt-6 text-sm text-muted-foreground">Versão {APP_VERSION}</p>
        <Button asChild className="mt-8" variant="outline">
          <Link to={ROUTES.underDevelopment}>Ver status da Sprint 00</Link>
        </Button>
      </div>
    </section>
  )
}
