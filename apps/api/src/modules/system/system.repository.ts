import { sql } from 'drizzle-orm'

import type { Database } from '@kifra/database'

/**
 * Acesso a dados do módulo system.
 * Exclusivamente consultas de infraestrutura; nenhuma regra de negócio.
 */
export class SystemRepository {
  constructor(private readonly db: Database) {}

  /** Retorna a latência da conexão em ms, ou null se o banco estiver indisponível. */
  async checkConnection(): Promise<number | null> {
    const startedAt = performance.now()

    try {
      await this.db.execute(sql`select 1 as ok`)
      return Math.round(performance.now() - startedAt)
    } catch {
      return null
    }
  }
}
