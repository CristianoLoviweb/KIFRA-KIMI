import type { SystemService } from './system.service'

/**
 * Server Functions do módulo system — contrato público do módulo (ADR-001 §4).
 * Único ponto de entrada que as aplicações podem invocar.
 */
export function createSystemFunctions(service: SystemService) {
  return {
    'health.check': () => service.getHealth(),
    'system.status': () => service.getStatus(),
  } as const
}

export type SystemFunctions = ReturnType<typeof createSystemFunctions>
