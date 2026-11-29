import passport from 'passport';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { prisma } from '../lib/prisma.js';

// ── Extend Express.User so TypeScript knows our shape ─────────────────────────
declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface User {
      id: string;
      login: string;
      name: string | null;
      avatar: string | null;
      accessToken: string;
    }
  }
}

export function configurePassport() {
  console.log('[Auth] GITHUB_CLIENT_ID:', process.env.GITHUB_CLIENT_ID);
  console.log('[Auth] GITHUB_CLIENT_SECRET exists:', !!process.env.GITHUB_CLIENT_SECRET);
  console.log('[Auth] Callback URL:', 'http://localhost:3001/api/auth/callback/github');

  passport.use(
    new GitHubStrategy(
      {
        clientID: process.env.GITHUB_CLIENT_ID!,
        clientSecret: process.env.GITHUB_CLIENT_SECRET!,
        callbackURL: 'http://localhost:3001/api/auth/callback/github',
        scope: ['repo', 'user', 'user:email'],
      },
      async (_accessToken: string, _refreshToken: string, profile: passport.Profile, done: (err: unknown, user?: Express.User | false) => void) => {
        console.log('[Auth] accessToken received:', !!_accessToken);
        console.log('[Auth] profile id:', profile.id);
        try {
          const githubId = profile.id;
          const login = profile.username ?? profile.displayName ?? githubId;
          const name = profile.displayName ?? null;
          const avatar =
            (profile.photos && profile.photos[0]?.value) ?? null;

          const user = await prisma.user.upsert({
            where: { githubId },
            update: { login, name, avatar, accessToken: _accessToken },
            create: { githubId, login, name, avatar, accessToken: _accessToken },
          });

          return done(null, {
            id: user.id,
            login: user.login,
            name: user.name,
            avatar: user.avatar,
            accessToken: user.accessToken,
          });
        } catch (err) {
          console.error('[Auth] DB error:', err);
          return done(err);
        }
      },
    ),
  );

  passport.serializeUser((user, done) => {
    done(null, user.id);
  });

  passport.deserializeUser(async (id: string, done) => {
    try {
      const user = await prisma.user.findUnique({ where: { id } });
      if (!user) return done(null, false);
      done(null, {
        id: user.id,
        login: user.login,
        name: user.name,
        avatar: user.avatar,
        accessToken: user.accessToken,
      });
    } catch (err) {
      done(err);
    }
  });
}
