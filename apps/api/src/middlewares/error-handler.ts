import type { ErrorHandler } from 'hono'
import { HTTPException } from 'hono/http-exception'

import type { ApiErrorBody } from '@kifra/shared'

/**
 * Tratamento centralizado de erros com envelope único oficial:
 * { error: { code, message } }. Mensagens técnicas nunca são expostas (docs/12 §9).
 */
export const errorHandler: ErrorHandler = (error, c) => {
  if (error instanceof HTTPException) {
    const body: ApiErrorBody = {
      error: { code: 'HTTP_ERROR', message: error.message },
    }
    return c.json(body, error.status)
  }

  console.error('[kifra-api] Erro não tratado:', error)

  const body: ApiErrorBody = {
    error: { code: 'INTERNAL_ERROR', message: 'Erro interno do servidor.' },
  }
  return c.json(body, 500)
}
