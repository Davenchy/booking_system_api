import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import { Provider } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as schema from './schema/';

export const DATABASE_PROVIDER = 'DATABASE_CONNECTION';

export const databaseProvider: Provider = {
  provide: DATABASE_PROVIDER,
  useFactory: (config: ConfigService) => {
    const pool = new Pool({
      connectionString: config.getOrThrow('DATABASE_URL'),
    });
    return drizzle(pool, { schema: { ...schema } });
  },
  inject: [ConfigService],
};
