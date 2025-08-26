import { Injectable } from '@nestjs/common';
import { reset, seed } from 'drizzle-seed';
import { DB } from './database.decorator';
import * as schema from './schema/';

@Injectable()
export class DatabaseService {
  constructor(@DB() private readonly db: DB) {}

  async reset() {
    await reset(this.db, schema);
  }

  async seed() {
    await seed(this.db, schema);
  }
}
