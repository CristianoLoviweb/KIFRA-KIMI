import { createHashRouter } from 'react-router-dom'

import { AppLayout } from '@/layouts/AppLayout'
import { HomePage } from '@/pages/home/HomePage'
import { NotFoundPage } from '@/pages/not-found/NotFoundPage'
import { UnderDevelopmentPage } from '@/pages/under-development/UnderDevelopmentPage'

import { ROUTES } from './paths'

export const router = createHashRouter([
  {
    path: ROUTES.home,
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'em-desenvolvimento', element: <UnderDevelopmentPage /> },
      { path: ROUTES.notFound, element: <NotFoundPage /> },
    ],
  },
])
