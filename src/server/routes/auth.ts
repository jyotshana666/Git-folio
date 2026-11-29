import { Router } from 'express';
import passport from 'passport';

const router = Router();

/** Step 1 — redirect user to GitHub OAuth consent screen */
router.get(
  '/github',
  passport.authenticate('github', { scope: ['repo', 'user', 'user:email'] }),
);

/** Step 2 — GitHub redirects back here after user grants access */
router.get(
  '/callback/github',
  (req, _res, next) => {
    console.log('[Auth] callback hit, query:', req.query);
    next();
  },
  passport.authenticate('github', {
    failureRedirect: 'http://localhost:3000/login?error=auth_failed',
    failureMessage: true,
  }),
  (req, res) => {
    console.log('[Auth] success, user:', req.user);
    res.redirect('http://localhost:3000/dashboard');
  },
);

/** Return the currently authenticated user (used by frontend auth guard) */
router.get('/me', (req, res) => {
  if (!req.isAuthenticated() || !req.user) {
    return res.status(401).json({ error: 'Not authenticated' });
  }
  const { id, login, name, avatar, accessToken } = req.user;
  return res.json({ id, login, name, avatar, accessToken });
});

/** Destroy the session (logout) */
router.post('/logout', (req, res, next) => {
  req.logout((err) => {
    if (err) return next(err);
    req.session.destroy(() => {
      res.clearCookie('connect.sid');
      res.json({ ok: true });
    });
  });
});

export default router;
