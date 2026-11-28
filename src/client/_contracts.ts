/**
 * @ai-contracts Frontend module index
 * Read this file to understand all available frontend modules.
 * Each export includes an @ai-context tag describing its purpose.
 */

// === Pages (route-level components) ===
/** @ai-context Landing page with hero section and feature highlights */
export { default as Home } from './pages/Home';
/** @ai-context Login form with email/password, handles JWT auth flow */
export { default as Login } from './pages/Login';

// === Components (reusable UI) ===
/** @ai-context App shell with header, sidebar, and content area */
export { default as Layout } from './components/Layout';
/** @ai-context Styled button with variants: primary, secondary, ghost, danger */
export { default as Button } from './components/Button';
/** @ai-context Form input with label, validation error display, and forwarded ref */
export { default as Input } from './components/Input';

// === Hooks (shared logic) ===
/** @ai-context Auth state: { user, login, logout, isLoading }. JWT stored in httpOnly cookie */
export { useAuth } from './hooks/useAuth';
/** @ai-context Generic fetch wrapper with loading/error states and auto-refresh */
export { useFetch } from './hooks/useFetch';
