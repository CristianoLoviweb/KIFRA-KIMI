import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres'
import pg from 'pg'

import * as schema from './schema/index'

export type Database = NodePgDatabase<typeof schema>

export interface DatabaseClient {
  db: Database
  close: () => Promise<void>
}

/**
 * Único ponto de criação de conexão com o PostgreSQL.
 * Consumido exclusivamente pela API; nenhuma aplicação cliente acessa o banco.
 */
export function createDatabaseClient(connectionString: string): DatabaseClient {
  const pool = new pg.Pool({
    connectionString,
    max: 10,
  })

  const db = drizzle(pool, { schema })

  return {
    db,
    close: async () => {
      await pool.end()
    },
  }
}
