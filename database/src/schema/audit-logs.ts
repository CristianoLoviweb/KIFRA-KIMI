import { index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

import { users } from './users'

/**
 * Auditoria centralizada e imutável (docs/07 §24, docs/10 §13).
 * Sem coluna updated_at: registros nunca são alterados.
 */
export const auditLogs = pgTable(
  'audit_logs',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    userId: uuid('user_id').references(() => users.id),
    module: text('module').notNull(),
    action: text('action').notNull(),
    origin: text('origin').notNull(),
    metadata: jsonb('metadata'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('audit_logs_user_id_idx').on(table.userId)],
)
