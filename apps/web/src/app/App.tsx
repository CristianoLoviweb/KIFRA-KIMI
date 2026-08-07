import { Suspense } from 'react'
import { RouterProvider } from 'react-router-dom'

import { ErrorBoundary } from '@/components/feedback/ErrorBoundary'
import { SplashScreen } from '@/components/feedback/SplashScreen'
import { AppProvider } from '@/providers/AppProvider'
import { router } from '@/routes/router'

export function App() {
  return (
    <ErrorBoundary>
      <AppProvider>
        <Suspense fallback={<SplashScreen />}>
          <RouterProvider router={router} />
        </Suspense>
      </AppProvider>
    </ErrorBoundary>
  )
}
