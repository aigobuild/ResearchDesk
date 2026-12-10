import { index, integer, sqliteTable, text, uniqueIndex } from 'drizzle-orm/sqlite-core';

export const records = sqliteTable('workspace_records', {
  id: text('id').primaryKey(),
  ownerId: text('owner_id').notNull(),
  kind: text('kind', { enum: ['code', 'document', 'research', 'board', 'design-system'] }).notNull(),
  name: text('name').notNull(),
  body: text('body').notNull(),
  version: integer('version').notNull().default(1),
  createdAt: text('created_at').notNull(),
  updatedAt: text('updated_at').notNull(),
  archivedAt: text('archived_at'),
}, table => [index('workspace_owner_kind').on(table.ownerId, table.kind)]);

export const revisions = sqliteTable('workspace_revisions', {
  id: text('id').primaryKey(),
  recordId: text('record_id').notNull().references(() => records.id, { onDelete: 'cascade' }),
  ownerId: text('owner_id').notNull(),
  version: integer('version').notNull(),
  name: text('name').notNull(),
  body: text('body').notNull(),
  createdAt: text('created_at').notNull(),
}, table => [uniqueIndex('workspace_record_version').on(table.recordId, table.version)]);
