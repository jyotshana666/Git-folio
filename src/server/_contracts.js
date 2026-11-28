/**
 * @ai-contracts Backend module index (Express)
 * Read this file to understand all available backend modules.
 */

// === Routes (API endpoints) ===
/** @ai-context Health check endpoint: GET /api/health → { status: "ok" } */
export { default as healthRoutes } from './routes/health.js';
/** @ai-context Auth routes: POST /api/auth/login, POST /api/auth/register, GET /api/auth/me */
export { default as authRoutes } from './routes/auth.js';

// === Services (business logic) ===
/** @ai-context JWT token generation, password hashing (bcrypt), user validation */
export { AuthService } from './services/auth-service.js';

// === Middleware ===
/** @ai-context CORS, JSON body parser, request logging, error handler */
export { applyMiddleware } from './middleware/index.js';
