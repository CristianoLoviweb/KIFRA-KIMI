import { Hono } from 'hono'

import type { Database } from '@kifra/database'
import { API_ROUTE_PREFIX, type ApiErrorBody } from '@kifra/shared'

import { corsMiddleware } from './middlewares/cors'
import { errorHandler } from './middlewares/error-handler'
import { requestLogger } from './middlewares/request-logger'
import { createSystemRoutes } from './modules/system/system.routes'

/**
 * Composição oficial da aplicação HTTP da API KIFRA.
 * Novos módulos são registrados aqui, sempre sob o prefixo versionado.
 */
export function createApp(db: Database) {
  const app = new Hono()

  app.use('*', requestLogger)
  app.use('*', corsMiddleware)

  app.route(API_ROUTE_PREFIX, createSystemRoutes(db))

  app.notFound((c) => {
    const body: ApiErrorBody = {
      error: { code: 'NOT_FOUND', message: 'Recurso não encontrado.' },
    }
    return c.json(body, 404)
  })

  app.onError(errorHandler)

  return app
}
