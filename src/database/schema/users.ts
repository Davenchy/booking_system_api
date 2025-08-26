import { boolean, pgTable, serial, varchar } from 'drizzle-orm/pg-core';

export const users = pgTable('users', {
  id: serial('id').primaryKey(),
  username: varchar('username').notNull(),
  email: varchar('email').unique().notNull(),
  hashedPassword: varchar('hashed_password').notNull(),
  isAdmin: boolean('is_admin').notNull().default(false),
});

export type UserSelect = typeof users.$inferSelect;
export type UserInsert = typeof users.$inferInsert;
