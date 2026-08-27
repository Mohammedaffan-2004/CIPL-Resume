import { env } from './env.js';

// Database Connection Configuration Options
export const databaseConfig = {
  connectionString: env.DATABASE_URL,
  maxPoolSize: 20,
  idleTimeoutMillis: 30000,
};
