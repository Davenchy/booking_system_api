import { Global, Module } from '@nestjs/common';
import { DATABASE_PROVIDER, databaseProvider } from './database.provider';
import { DatabaseService } from './database.service';

@Global()
@Module({
  providers: [databaseProvider, DatabaseService],
  exports: [DATABASE_PROVIDER, DatabaseService],
})
export class DatabaseModule {}
