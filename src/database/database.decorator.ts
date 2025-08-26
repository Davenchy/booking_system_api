import { Inject } from '@nestjs/common';
import { NodePgDatabase } from 'drizzle-orm/node-postgres';
import { DATABASE_PROVIDER } from './database.provider';
import * as schema from './schema/';

export const DB = () => Inject(DATABASE_PROVIDER);
export type DB = NodePgDatabase<typeof schema>;
