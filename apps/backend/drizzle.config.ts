import { config } from 'dotenv';
import { resolve } from 'path';
import type { Config } from 'drizzle-kit';

config({ path: resolve(__dirname, '../../.env') });

export default {
  schema: './src/db/schema.ts',
  out: './drizzle',
  driver: 'pg',
  dbCredentials: {
    connectionString: process.env.DATABASE_URL || '',
  },
} satisfies Config;
