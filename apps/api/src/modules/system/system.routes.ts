import { Hono } from 'hono'

import type { Database } from '@kifra/database'

import { createSystemFunctions } from './system.functions'
import { SystemRepository } from './system.repository'
import { SystemService } from './system.service'

/**
 * Binding HTTP do módulo system (Controller).
 * Recebe requisições e retorna respostas; nenhuma lógica nesta camada.
 */
export function createSystemRoutes(db: Database) {
  const routes = new Hono()

  const repository = new SystemRepository(db)
  const service = new SystemService(repository)
  const functions = createSystemFunctions(service)

  routes.get('/health', async (c) => c.json(await functions['health.check']()))
  routes.get('/system/status', async (c) => c.json(await functions['system.status']()))

  return routes
}
