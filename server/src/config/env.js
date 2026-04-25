const dotenv = require('dotenv');

dotenv.config();

const missing = [];
const dbUri = process.env.DB_URI || process.env.DATABASE_URL;

if (!process.env.PORT) {
  missing.push('PORT');
}

if (!dbUri) {
  missing.push('DB_URI or DATABASE_URL');
}

if (!process.env.JWT_SECRET) {
  missing.push('JWT_SECRET');
}

if (missing.length > 0) {
  throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
}

const port = Number(process.env.PORT);

if (!Number.isInteger(port) || port <= 0) {
  throw new Error('PORT must be a positive integer');
}

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = dbUri;
}

module.exports = {
  PORT: port,
  DATABASE_URL: process.env.DATABASE_URL,
  JWT_SECRET: process.env.JWT_SECRET
};
