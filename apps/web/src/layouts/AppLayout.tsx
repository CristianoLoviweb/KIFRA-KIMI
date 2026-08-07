import { Outlet } from 'react-router-dom'

import { Footer, Header, MainContent, Sidebar } from '@/components/layout'

export function AppLayout() {
  return (
    <div className="kifra-shell flex min-h-screen bg-background">
      <Sidebar />

      <div className="flex min-h-screen min-w-0 flex-1 flex-col">
        <Header />

        <MainContent>
          <Outlet />
        </MainContent>

        <Footer />
      </div>
    </div>
  )
}
