import { API_SERVICE_NAME, type HealthCheckResponse, type SystemStatusResponse } from '@kifra/shared'

import type { SystemRepository } from './system.repository'

const API_VERSION = '0.0.0'

/**
 * Orquestração do módulo system.
 * Nenhuma regra de negócio e nenhum SQL nesta camada.
 */
export class SystemService {
  constructor(private readonly repository: SystemRepository) {}

  async getHealth(): Promise<HealthCheckResponse> {
    return {
      status: 'ok',
      service: API_SERVICE_NAME,
      timestamp: new Date().toISOString(),
    }
  }

  async getStatus(): Promise<SystemStatusResponse> {
    const latencyMs = await this.repository.checkConnection()

    return {
      status: latencyMs === null ? 'degraded' : 'ok',
      service: API_SERVICE_NAME,
      version: API_VERSION,
      timestamp: new Date().toISOString(),
      database: {
        connected: latencyMs !== null,
        latencyMs,
      },
    }
  }
}
