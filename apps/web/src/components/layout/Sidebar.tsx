import { NavLink } from 'react-router-dom'

import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { NAVIGATION_ITEMS } from '@/routes/navigation'

export function Sidebar() {
  return (
    <aside className="hidden w-72 shrink-0 border-r bg-card/70 lg:flex lg:min-h-screen lg:flex-col">
      <div className="flex h-16 items-center border-b px-6">
        <NavLink to="/" aria-label={`${APP_NAME} — Dashboard`}>
          <img src="/brand/logo-horizontal.png" alt={APP_NAME} className="h-9 w-auto" />
        </NavLink>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-4" aria-label="Navegação principal">
        {NAVIGATION_ITEMS.map((item) => {
          const Icon = item.icon

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                  isActive && 'bg-accent text-accent-foreground',
                )
              }
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <div className="border-t p-4 text-xs text-muted-foreground">Projeto em desenvolvimento.</div>
    </aside>
  )
}
