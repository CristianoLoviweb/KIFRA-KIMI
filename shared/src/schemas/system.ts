import { z } from 'zod'

/**
 * Schemas oficiais de infraestrutura da plataforma.
 * Fonte única de validação (docs/10 §15, docs/12 §10).
 */

/** Status oficiais de uma conta de usuário (fundação para a Sprint 03). */
export const userStatusSchema = z.enum(['pending', 'active', 'blocked'])

export type UserStatus = z.infer<typeof userStatusSchema>

/** Resposta da Server Function health.check. */
export const healthCheckResponseSchema = z.object({
  status: z.literal('ok'),
  service: z.string(),
  timestamp: z.string(),
})

export type HealthCheckResponse = z.infer<typeof healthCheckResponseSchema>

/** Resposta da Server Function system.status. */
export const systemStatusResponseSchema = z.object({
  status: z.enum(['ok', 'degraded']),
  service: z.string(),
  version: z.string(),
  timestamp: z.string(),
  database: z.object({
    connected: z.boolean(),
    latencyMs: z.number().nullable(),
  }),
})

export type SystemStatusResponse = z.infer<typeof systemStatusResponseSchema>
