import { logger } from 'hono/logger'

/**
 * Logger de requisições do próprio Hono: método, caminho, status e tempo.
 * Nunca registra corpos, credenciais ou dados sensíveis (docs/10 §14).
 */
export const requestLogger = logger()
