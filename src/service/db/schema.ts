import type { ModelMessage } from 'ai';
import { sql } from 'drizzle-orm';
import { check, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core';

export const contacts = sqliteTable('contacts', {
  id: integer('id').primaryKey(),
  createdAt: integer('created_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`),
  updatedAt: integer('updated_at', { mode: 'timestamp' })
    .notNull()
    .default(sql`(unixepoch())`)
    .$onUpdate(() => new Date()),
  telegramId: text('telegram_id').notNull().unique(),
  name: text('name'),
});

export type ChatSessionContext = {
  messages: ModelMessage[];
};

export const chatSessions = sqliteTable(
  'chat_sessions',
  {
    id: integer('id').primaryKey(),
    createdAt: integer('created_at', { mode: 'timestamp' })
      .notNull()
      .default(sql`(unixepoch())`),
    updatedAt: integer('updated_at', { mode: 'timestamp' })
      .notNull()
      .default(sql`(unixepoch())`)
      .$onUpdate(() => new Date()),
    status: text('status', { enum: ['active', 'closed'] }).notNull(),
    contactId: integer('contact_id')
      .notNull()
      .references(() => contacts.id, { onDelete: 'cascade' }),
    context: text('context', { mode: 'json' })
      .$type<ChatSessionContext>()
      .notNull()
      .default({ messages: [] }),
  },
  table => [
    check('chat_sessions_status_check', sql`${table.status} in ('active', 'closed')`),
  ],
);
