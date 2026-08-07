import { Link, useLocation } from 'react-router-dom'

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import { APP_NAME } from '@/lib/constants'
import { getNavigationItem, ROUTES } from '@/routes'

import { MobileNavigation } from './MobileNavigation'

export function Header() {
  const location = useLocation()
  const currentItem = getNavigationItem(location.pathname)
  const isDashboard = currentItem.path === ROUTES.dashboard

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur">
      <div className="flex h-16 items-center gap-3 px-4 sm:px-6 lg:px-8">
        <MobileNavigation />

        <Link to={ROUTES.dashboard} className="flex items-center gap-2 lg:hidden" aria-label={`${APP_NAME} — Dashboard`}>
          <img src="/brand/icone-app.png" alt="" className="h-8 w-8 rounded-lg" />
          <span className="sr-only">{APP_NAME}</span>
        </Link>

        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-semibold sm:hidden">{currentItem.label}</h1>

          <Breadcrumb className="hidden sm:flex">
            <BreadcrumbList>
              <BreadcrumbItem>
                {isDashboard ? (
                  <BreadcrumbPage>Início</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink asChild>
                    <Link to={ROUTES.dashboard}>Início</Link>
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>

              {!isDashboard ? (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{currentItem.label}</BreadcrumbPage>
                  </BreadcrumbItem>
                </>
              ) : null}
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>
    </header>
  )
}
