'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  GitBranch,
  Search,
  LogOut,
  Star,
  Lock,
  Globe,
  Code2,
  Loader2,
  AlertCircle,
  RefreshCw,
  FolderOpen,
  Plus,
  X,
} from 'lucide-react';
import { useGitHubStore, type GitHubRepo } from '@/store/use-github-store';
import { fetchAllRepos, fetchAuthUser } from '@/lib/github';
import { FolderSidebar } from '@/components/folder-sidebar';
import { CreateFolderModal } from '@/components/create-folder-modal';
import { AssignReposModal } from '@/components/assign-repos-modal';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const router = useRouter();
  const { token, user, repos, folders, setUser, setRepos, logout, removeRepoFromFolder } =
    useGitHubStore();

  const [search, setSearch] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);

  // Guard: redirect to home if no token
  useEffect(() => {
    if (!token) router.replace('/');
  }, [token, router]);

  // Fetch user info if not cached
  useQuery({
    queryKey: ['github-user', token],
    enabled: !!token && !user,
    queryFn: async () => {
      const u = await fetchAuthUser(token!);
      setUser(u);
      return u;
    },
  });

  // Fetch all repos
  const { isLoading, isError, error, refetch } = useQuery({
    queryKey: ['github-repos', token],
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
    queryFn: async () => {
      const data = await fetchAllRepos(token!);
      setRepos(data);
      return data;
    },
  });

  function handleLogout() {
    logout();
    router.replace('/');
  }

  // Resolve selected folder object
  const selectedFolder = folders.find((f) => f.id === selectedFolderId) ?? null;

  // Repos to display: folder-filtered then search-filtered
  const baseRepos = selectedFolder
    ? repos.filter((r) => selectedFolder.repoIds.includes(r.id))
    : repos;

  const filtered = baseRepos.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  if (!token) return null;

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      {/* ── Header ───────────────────────────────────── */}
      <header className="header">
        <div className="header-brand">
          <GitBranch size={22} className="text-[hsl(var(--primary))]" />
          <span>Git-Folio</span>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={user.avatar_url}
                alt={user.login}
                className="w-7 h-7 rounded-full border border-[hsl(var(--border))]"
              />
              <span className="font-medium text-[hsl(var(--foreground))]">
                {user.name ?? user.login}
              </span>
            </div>
          )}
          <button
            onClick={handleLogout}
            className="btn btn-ghost btn-sm flex items-center gap-1.5"
            title="Logout"
          >
            <LogOut size={14} />
            Logout
          </button>
        </div>
      </header>

      {/* ── Body: sidebar + main ─────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">
        {/* Left: Folder sidebar */}
        <FolderSidebar
          selectedFolderId={selectedFolderId}
          onSelectFolder={(id) => {
            setSelectedFolderId(id);
            setSearch('');
          }}
          onCreateFolder={() => setCreateModalOpen(true)}
        />

        {/* Right: Repo panel */}
        <section className="flex-1 min-w-0">
          {/* Top bar */}
          <div className="flex items-center justify-between mb-5 gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight">
                {selectedFolder ? (
                  <span className="flex items-center gap-2">
                    <FolderOpen size={18} className="text-[hsl(var(--primary))]" />
                    {selectedFolder.name}
                  </span>
                ) : (
                  'All Repositories'
                )}
              </h1>
              {!isLoading && (
                <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">
                  {filtered.length} of {repos.length} repos
                  {search && ` matching "${search}"`}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {/* Add Repos button — only when folder selected */}
              {selectedFolder && (
                <button
                  onClick={() => setAssignModalOpen(true)}
                  className="btn btn-primary btn-sm flex items-center gap-1.5"
                >
                  <Plus size={13} />
                  Add Repos
                </button>
              )}
              <button
                onClick={() => refetch()}
                className="btn btn-secondary btn-sm flex items-center gap-1.5"
                disabled={isLoading}
                title="Refresh repos"
              >
                <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-5">
            <Search
              size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
            />
            <input
              type="text"
              className="input w-full pl-9"
              placeholder={
                selectedFolder
                  ? `Filter ${selectedFolder.name} repos…`
                  : 'Filter repositories by name…'
              }
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Loading state */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-[hsl(var(--muted-foreground))]">
              <Loader2 size={30} className="animate-spin text-[hsl(var(--primary))]" />
              <p className="text-sm">Fetching all repositories…</p>
            </div>
          )}

          {/* Error state */}
          {isError && (
            <div className="flex items-center gap-3 p-4 rounded-lg border border-[hsl(var(--destructive))] bg-[hsl(var(--destructive)/0.08)] text-[hsl(var(--destructive))]">
              <AlertCircle size={18} />
              <div>
                <p className="font-medium text-sm">Failed to load repositories</p>
                <p className="text-xs opacity-75 mt-0.5">
                  {(error as Error)?.message ?? 'Unknown error'}
                </p>
              </div>
            </div>
          )}

          {/* Repo list */}
          {!isLoading && !isError && (
            <>
              {/* Empty folder prompt */}
              {selectedFolder && selectedFolder.repoIds.length === 0 && !search && (
                <div className="text-center py-16 flex flex-col items-center gap-3">
                  <FolderOpen size={36} className="text-[hsl(var(--muted-foreground)/0.4)]" />
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">
                    This folder is empty.
                  </p>
                  <button
                    onClick={() => setAssignModalOpen(true)}
                    className="btn btn-primary btn-sm flex items-center gap-1.5"
                  >
                    <Plus size={13} />
                    Add Repos
                  </button>
                </div>
              )}

              {filtered.length === 0 && (search || (selectedFolder && selectedFolder.repoIds.length > 0)) && (
                <div className="text-center py-14 text-[hsl(var(--muted-foreground))] text-sm">
                  {search ? `No repositories matching "${search}"` : 'No repositories found.'}
                </div>
              )}

              {filtered.length > 0 && (
                <div className="grid gap-2.5">
                  {filtered.map((repo) => (
                    <RepoCard
                      key={repo.id}
                      repo={repo}
                      inFolder={!!selectedFolder}
                      onRemove={
                        selectedFolder
                          ? () => removeRepoFromFolder(selectedFolder.id, repo.id)
                          : undefined
                      }
                    />
                  ))}
                </div>
              )}
            </>
          )}
        </section>
      </div>

      {/* ── Modals ───────────────────────────────────── */}
      <CreateFolderModal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        onCreated={(id) => setSelectedFolderId(id)}
      />

      {selectedFolder && (
        <AssignReposModal
          open={assignModalOpen}
          onClose={() => setAssignModalOpen(false)}
          folderId={selectedFolder.id}
          folderName={selectedFolder.name}
        />
      )}
    </div>
  );
}

// ── RepoCard ─────────────────────────────────────────────────────────────────

interface RepoCardProps {
  repo: GitHubRepo;
  inFolder: boolean;
  onRemove?: () => void;
}

function RepoCard({ repo, inFolder, onRemove }: RepoCardProps) {
  return (
    <div className={cn('feature-card flex items-center gap-3 group relative', inFolder && 'pr-10')}>
      {/* Link area */}
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col sm:flex-row sm:items-center sm:justify-between gap-2 min-w-0 no-underline"
      >
        {/* Left */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="font-semibold text-sm text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors truncate">
              {repo.name}
            </span>
            <VisibilityBadge visibility={repo.visibility} />
          </div>
          {repo.description && (
            <p className="text-xs text-[hsl(var(--muted-foreground))] line-clamp-1">
              {repo.description}
            </p>
          )}
        </div>

        {/* Right */}
        <div className="flex items-center gap-4 text-xs text-[hsl(var(--muted-foreground))] shrink-0">
          {repo.language && (
            <span className="flex items-center gap-1">
              <Code2 size={11} />
              {repo.language}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Star size={11} className="text-yellow-500" />
            {repo.stargazers_count.toLocaleString()}
          </span>
        </div>
      </a>

      {/* Remove from folder X button */}
      {inFolder && onRemove && (
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onRemove(); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--destructive))] hover:bg-[hsl(var(--destructive)/0.1)] transition-colors opacity-0 group-hover:opacity-100"
          title="Remove from folder"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}

function VisibilityBadge({ visibility }: { visibility: 'public' | 'private' }) {
  const isPrivate = visibility === 'private';
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-medium border',
        isPrivate
          ? 'border-[hsl(var(--muted-foreground)/0.4)] text-[hsl(var(--muted-foreground))]'
          : 'border-[hsl(var(--primary)/0.4)] text-[hsl(var(--primary))]'
      )}
    >
      {isPrivate ? <Lock size={9} /> : <Globe size={9} />}
      {visibility}
    </span>
  );
}
