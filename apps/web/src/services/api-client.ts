import type { z } from 'zod'

import type { ApiErrorBody } from '@kifra/shared'

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000'

/** Erro oficial da camada de acesso à API, seguindo o envelope { error: { code, message } }. */
export class ApiError extends Error {
  readonly code: string
  readonly status: number

  constructor(code: string, message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.status = status
  }
}

/**
 * Client tipado da API KIFRA.
 * Única porta de saída da aplicação Web para as Server Functions.
 * Toda resposta é validada pelos schemas oficiais do @kifra/shared.
 */
export async function apiGet<S extends z.ZodType>(path: string, schema: S): Promise<z.infer<S>> {
  const response = await fetch(`${API_URL}${path}`, {
    headers: { Accept: 'application/json' },
  })

  const payload: unknown = await response.json()

  if (!response.ok) {
    const body = payload as Partial<ApiErrorBody>
    throw new ApiError(
      body.error?.code ?? 'HTTP_ERROR',
      body.error?.message ?? 'Erro na comunicação com a API.',
      response.status,
    )
  }

  return schema.parse(payload)
}
