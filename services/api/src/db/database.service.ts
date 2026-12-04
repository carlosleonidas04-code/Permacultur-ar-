import { Injectable } from '@nestjs/common';
import { NodePgDatabase, drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

@Injectable()
export class DatabaseService {
  readonly pool: Pool;
  readonly db: NodePgDatabase<typeof schema>;

  constructor() {
    const connectionString =
      process.env.DATABASE_URL ??
      'postgresql://permacultur:permacultur@localhost:5432/permacultur_ar';
    this.pool = new Pool({ connectionString });
    this.db = drizzle(this.pool, { schema });
  }
}
