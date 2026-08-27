import { app } from './app.js';
import { env } from './config/env.js';
import { initializeDatabaseConnection } from './database/index.js';
import { logger } from './utils/logger.js';

export const startServer = async () => {
  // Graceful database probe (does not block HTTP listener startup if DB is offline)
  await initializeDatabaseConnection();

  const server = app.listen(env.PORT, () => {
    logger.info(`REST API running on http://localhost:${env.PORT}`);
    logger.info(`Health check available at http://localhost:${env.PORT}/api/health`);
  });

  return server;
};

// Start server if executed directly
startServer();
