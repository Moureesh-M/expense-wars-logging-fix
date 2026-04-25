# Backend Logging + Config Improvements (Roommate Wars)

## Issues Found

- Logging was scattered across controllers with unstructured `console.log` statements.
- Request lifecycle visibility was missing because Morgan middleware was not active.
- Config behavior was inconsistent: `PORT` was hardcoded in server startup.
- Required environment variables were not validated at boot.
- Error responses were generic and handled inconsistently, making failures hard to trace.

## Changes Implemented

### 1) Logging
- Enabled `morgan` middleware in server bootstrap.
- Added lifecycle request logs with method, route, status, and response time:
  - `:method :url :status :response-time ms`
- Removed scattered controller logging and moved failure visibility to centralized error handling.

### 2) Environment Config
- Added centralized env bootstrap module at `server/src/config/env.js`.
- Loaded env values with `dotenv`.
- Removed hardcoded port usage from `server/server.js` and replaced with validated env config.
- Added `DB_URI` support and fallback to `DATABASE_URL` for compatibility:
  - Runtime validation accepts either `DB_URI` or `DATABASE_URL`.
  - Prisma config now reads `process.env.DB_URI || process.env.DATABASE_URL`.

### 3) Startup Validation
- Added fail-fast checks on boot for required variables:
  - `PORT`
  - `JWT_SECRET`
  - `DB_URI` or `DATABASE_URL`
- Added numeric validation for `PORT` (must be positive integer).
- Server now throws on invalid/missing env config before listening.

### 4) Error Visibility
- Added centralized Express error middleware in `server/server.js`.
- Error logs now include request context and stack trace in structured JSON written to stderr.
- Controllers now delegate errors via `next(err)` for consistent behavior.

### 5) .env Example
- Updated `server/.env.example` to include placeholders for:
  - `PORT`
  - `DB_URI`
  - `DATABASE_URL`
  - `JWT_SECRET`

## Why This Improves Debuggability and Reliability

- Each request now has a complete lifecycle log entry with timing and status, making failures traceable.
- Environment configuration is centralized and validated at startup, reducing hidden runtime failures.
- Error handling is consistent and context-rich, improving incident diagnosis across development and production.
- Hardcoded runtime config was removed, improving portability across environments.
