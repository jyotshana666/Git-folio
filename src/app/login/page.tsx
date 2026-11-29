'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GitBranch } from 'lucide-react';
import { useGitHubStore } from '@/store/use-github-store';

// ── Constants ─────────────────────────────────────────────────────────────────
const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3001';

export default function LoginPage() {
  const router = useRouter();
  const { dbUser, hasHydrated } = useGitHubStore();

  // Already authenticated → skip login
  useEffect(() => {
    if (!hasHydrated) return;
    if (dbUser) router.replace('/dashboard');
  }, [hasHydrated, dbUser, router]);

  function handleSignIn() {
    // Hard-navigate to the Express OAuth route — not a Next.js route
    window.location.href = `${SERVER_URL}/api/auth/github`;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--background))] px-4">
      <div className="w-full max-w-md">

        {/* Logo */}
        <div className="flex flex-col items-center mb-10 gap-3">
          <div className="flex items-center gap-2 text-[hsl(var(--primary))]">
            <GitBranch size={40} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Git-Folio</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] text-center">
            Organize. Manage. Showcase.
          </p>
        </div>

        {/* Card */}
        <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-8 shadow-lg flex flex-col gap-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">Sign in to Git-Folio</h2>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              Connect your GitHub account to organize repos, manage visibility,
              and generate your profile README.
            </p>
          </div>

          <button
            onClick={handleSignIn}
            className="btn btn-primary btn-md w-full flex items-center justify-center gap-2"
          >
            <GitBranch size={18} />
            Sign in with GitHub
          </button>

          <p className="text-xs text-center text-[hsl(var(--muted-foreground))]">
            Git-Folio requests{' '}
            <code className="bg-[hsl(var(--secondary))] px-1 py-0.5 rounded">repo</code>
            {' '}and{' '}
            <code className="bg-[hsl(var(--secondary))] px-1 py-0.5 rounded">user</code>
            {' '}scopes to read and manage your repositories.
            Your access token is stored securely and never shared.
          </p>
        </div>
      </div>
    </div>
  );
}
