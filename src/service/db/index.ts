import 'dotenv/config';
import { defineRelations } from 'drizzle-orm';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema.js';

export * from './schema.js';

const relations = defineRelations(schema);

export const db = drizzle(process.env.DB_FILE_NAME!, { relations });
await db.run('PRAGMA foreign_keys = ON');
