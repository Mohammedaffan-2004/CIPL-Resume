import pg from 'pg';
import { databaseConfig } from '../config/database.js';
import { logger } from '../utils/logger.js';

const { Pool } = pg;

// PostgreSQL Connection Pool Infrastructure Setup
export const pool = new Pool({
  connectionString: databaseConfig.connectionString,
  max: databaseConfig.maxPoolSize,
  idleTimeoutMillis: databaseConfig.idleTimeoutMillis,
});

let isDatabaseConnected = false;

// Attempt graceful initial database probe without crashing application
export const initializeDatabaseConnection = async (): Promise<boolean> => {
  try {
    const client = await pool.connect();
    logger.info('PostgreSQL database connected successfully');
    client.release();
    isDatabaseConnected = true;
    return true;
  } catch (error) {
    logger.warn('PostgreSQL database connection unavailable. Server starting in offline mode.');
    isDatabaseConnected = false;
    return false;
  }
};

export const getDbStatus = () => isDatabaseConnected;
