import dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env file if available
dotenv.config();

export const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT || '4000', 10),
  DATABASE_URL: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/recruitment_db',
  JWT_SECRET: process.env.JWT_SECRET || 'dev-secret-key-change-in-prod',
  CORS_ORIGIN: process.env.CORS_ORIGIN || '*',
};
