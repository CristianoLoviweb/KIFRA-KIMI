import {
  healthCheckResponseSchema,
  systemStatusResponseSchema,
  type HealthCheckResponse,
  type SystemStatusResponse,
} from '@kifra/shared'

import { apiGet } from './api-client'

/** Server Function health.check do módulo system. */
export function getHealth(): Promise<HealthCheckResponse> {
  return apiGet('/v1/health', healthCheckResponseSchema)
}

/** Server Function system.status do módulo system. */
export function getSystemStatus(): Promise<SystemStatusResponse> {
  return apiGet('/v1/system/status', systemStatusResponseSchema)
}
