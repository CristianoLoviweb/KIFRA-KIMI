import { NavLink, Outlet } from 'react-router-dom'

import { APP_NAME, APP_TAGLINE } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/routes/paths'

const navigation = [
  { label: 'Início', to: ROUTES.home },
  { label: 'Em desenvolvimento', to: ROUTES.underDevelopment },
]

export function AppLayout() {
  return (
    <div className="kifra-shell flex min-h-screen flex-col">
      <header className="border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <NavLink to={ROUTES.home} className="flex items-center gap-3" aria-label={`${APP_NAME} — início`}>
            <img src="/brand/logo-horizontal.png" alt={APP_NAME} className="h-9 w-auto" />
            <span className="sr-only">{APP_TAGLINE}</span>
          </NavLink>

          <nav className="flex items-center gap-2" aria-label="Navegação principal">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === ROUTES.home}
                className={({ isActive }) =>
                  cn(
                    'rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground',
                    isActive && 'bg-accent text-accent-foreground',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 px-6 py-10">
        <Outlet />
      </main>

      <footer className="border-t bg-background/80">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span>{APP_NAME}</span>
          <span>Projeto em desenvolvimento.</span>
        </div>
      </footer>
    </div>
  )
}
