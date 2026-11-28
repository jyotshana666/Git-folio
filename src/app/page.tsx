'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GitBranch, KeyRound, Loader2, AlertCircle } from 'lucide-react';
import { useGitHubStore } from '@/store/use-github-store';
import { fetchAuthUser } from '@/lib/github';

export default function TokenPage() {
  const router = useRouter();
  const { token, setToken, setUser } = useGitHubStore();

  const [inputToken, setInputToken] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // If token already stored, redirect to dashboard
  useEffect(() => {
    if (token) {
      router.replace('/dashboard');
    }
  }, [token, router]);

  async function handleConnect(e: React.FormEvent) {
    e.preventDefault();
    if (!inputToken.trim()) return;

    setLoading(true);
    setError('');

    try {
      const user = await fetchAuthUser(inputToken.trim());
      setToken(inputToken.trim());
      setUser(user);
      router.push('/dashboard');
    } catch {
      setError('Invalid token. Try again.');
    } finally {
      setLoading(false);
    }
  }

  if (token) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--background))] px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8 gap-3">
          <div className="flex items-center gap-2 text-[hsl(var(--primary))]">
            <GitBranch size={36} />
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Git-Folio</h1>
          <p className="text-sm text-[hsl(var(--muted-foreground))] text-center">
            Organize. Manage. Showcase.
          </p>
        </div>

        {/* Card */}
        <div className="bg-[hsl(var(--card))] border border-[hsl(var(--border))] rounded-xl p-8 shadow-lg">
          <div className="flex items-center gap-2 mb-6">
            <KeyRound size={18} className="text-[hsl(var(--primary))]" />
            <h2 className="text-lg font-semibold">Connect your GitHub</h2>
          </div>

          <p className="text-sm text-[hsl(var(--muted-foreground))] mb-6">
            Enter a GitHub Personal Access Token with{' '}
            <code className="bg-[hsl(var(--secondary))] px-1 py-0.5 rounded text-xs">repo</code>{' '}
            and{' '}
            <code className="bg-[hsl(var(--secondary))] px-1 py-0.5 rounded text-xs">user</code>{' '}
            scopes to get started.
          </p>

          <form onSubmit={handleConnect} className="flex flex-col gap-4">
            <div className="input-group">
              <label htmlFor="pat" className="input-label">
                Personal Access Token
              </label>
              <input
                id="pat"
                type="password"
                className={`input w-full font-mono text-sm ${error ? 'input-error' : ''}`}
                placeholder="ghp_xxxxxxxxxxxxxxxxxxxx"
                value={inputToken}
                onChange={(e) => {
                  setInputToken(e.target.value);
                  setError('');
                }}
                autoComplete="off"
                spellCheck={false}
                disabled={loading}
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-[hsl(var(--destructive))] text-sm">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-md w-full mt-2 gap-2"
              disabled={loading || !inputToken.trim()}
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Connecting…
                </>
              ) : (
                <>
                  <GitBranch size={16} />
                  Connect
                </>
              )}
            </button>
          </form>

          <p className="text-xs text-[hsl(var(--muted-foreground))] mt-6 text-center">
            Your token is stored locally and never sent to any server.{' '}
            <a
              href="https://github.com/settings/tokens/new?scopes=repo,user,read:org"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-[hsl(var(--foreground))] transition-colors"
            >
              Create a token →
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
