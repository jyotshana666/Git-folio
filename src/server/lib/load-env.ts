/**
 * Loads .env then .env.local so both Prisma-managed vars (.env)
 * and Neon-managed vars (.env.local) are available to the Express server.
 * Import this once at the top of src/server/index.ts before anything else.
 */
import { config } from 'dotenv';
import { resolve } from 'path';

const root = process.cwd();
config({ path: resolve(root, '.env') });
config({ path: resolve(root, '.env.local'), override: false });
