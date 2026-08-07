/**
 * Tipos estruturais da plataforma KIFRA.
 * Somente contratos universais, sem regras de negócio.
 */

/** Origens oficiais de uma ação na plataforma (docs/07, docs/15 §3). */
export const EVENT_ORIGINS = ['web', 'mobile', 'admin', 'system'] as const

export type EventOrigin = (typeof EVENT_ORIGINS)[number]

/** Envelope único de erro da API (convenção oficial — Sprint 02). */
export interface ApiErrorBody {
  error: {
    code: string
    message: string
  }
}
