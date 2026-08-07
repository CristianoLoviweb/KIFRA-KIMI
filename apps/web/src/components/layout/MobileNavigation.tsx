import { Menu } from 'lucide-react'
import { NavLink } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { APP_NAME } from '@/lib/constants'
import { cn } from '@/lib/utils'
import { NAVIGATION_ITEMS } from '@/routes/navigation'

export function MobileNavigation() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Abrir navegação">
          <Menu className="h-5 w-5" aria-hidden="true" />
        </Button>
      </DialogTrigger>

      <DialogContent className="left-0 top-0 h-full max-h-none w-80 max-w-[85vw] translate-x-0 translate-y-0 rounded-none border-r p-0 sm:w-80">
        <DialogHeader className="border-b p-4 text-left">
          <DialogTitle className="flex items-center gap-3">
            <img src="/brand/icone-app.png" alt="" className="h-8 w-8 rounded-lg" />
            <span>{APP_NAME}</span>
          </DialogTitle>
          <DialogDescription>Navegação principal</DialogDescription>
        </DialogHeader>

        <nav className="flex flex-col gap-1 overflow-y-auto p-4" aria-label="Navegação móvel">
          {NAVIGATION_ITEMS.map((item) => {
            const Icon = item.icon

            return (
              <DialogClose asChild key={item.path}>
                <NavLink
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
              </DialogClose>
            )
          })}
        </nav>
      </DialogContent>
    </Dialog>
  )
}
