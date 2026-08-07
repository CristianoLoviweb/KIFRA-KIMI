import { index, jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

import { users } from './users'

/**
 * Espinha dorsal orientada a eventos da plataforma (docs/15).
 * Eventos representam fatos ocorridos; são imutáveis.
 */
export const systemEvents = pgTable(
  'system_events',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    name: text('name').notNull(),
    module: text('module').notNull(),
    userId: uuid('user_id').references(() => users.id),
    origin: text('origin').notNull(),
    payload: jsonb('payload'),
    createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => [index('system_events_name_idx').on(table.name)],
)
