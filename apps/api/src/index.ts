import { serve } from '@hono/node-server'

import { createDatabaseClient } from '@kifra/database'
import { API_ROUTE_PREFIX } from '@kifra/shared'

import { createApp } from './app'
import { env } from './config/env'

const client = createDatabaseClient(env.DATABASE_URL)
const app = createApp(client.db)

const server = serve(
  {
    fetch: app.fetch,
    port: env.API_PORT,
    hostname: env.API_HOST,
  },
  (info) => {
    console.log(`[kifra-api] Server Functions disponíveis em http://${info.address}:${info.port}${API_ROUTE_PREFIX}`)
  },
)

async function shutdown() {
  server.close()
  await client.close()
  process.exit(0)
}

process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)
