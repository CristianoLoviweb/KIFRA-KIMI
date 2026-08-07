import { cors } from 'hono/cors'

import { env } from '../config/env'

/**
 * CORS restritivo: somente a origem oficial da aplicação Web (docs/10 §8, §16).
 */
export const corsMiddleware = cors({
  origin: env.WEB_ORIGIN,
  allowMethods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
  maxAge: 600,
})
