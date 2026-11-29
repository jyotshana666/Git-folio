'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  GitBranch,
  GitFork,
  FileText,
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
  CheckSquare,
  Square,
} from 'lucide-react';
import { useGitHubStore, type GitHubRepo } from '@/store/use-github-store';
import { Button } from '@/components/ui/button';
import { fetchAllRepos, fetchAuthUser, updateRepoVisibility, sleep, checkRepoEditable } from '@/lib/github';
import { FolderSidebar, VIRTUAL_OSS_ID } from '@/components/folder-sidebar';
import { CreateFolderModal } from '@/components/create-folder-modal';
import { AssignReposModal } from '@/components/assign-repos-modal';
import { Checkbox } from '@/components/ui/checkbox';
import { cn } from '@/lib/utils';
import { toast } from '@/components/ui/toaster';

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3001';

export default function DashboardPage() {
  const router = useRouter();
  const {
    token, user, repos, folders, ossRepoIds, hasHydrated,
    setUser, setRepos, updateRepo, logout, setDbUser, setToken, dbUser,
    removeRepoFromFolder, toggleOSS,
  } = useGitHubStore();

  const [search, setSearch] = useState('');
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(null);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [assignModalOpen, setAssignModalOpen] = useState(false);

  // ── Selection mode ─────────────────────────────────
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
  const [bulkLoading, setBulkLoading] = useState(false);

  // Guard — check OAuth session with Express backend
  useEffect(() => {
    if (!hasHydrated) return;
    fetch(`${SERVER_URL}/api/auth/me`, { credentials: 'include' })
      .then((r) => {
        if (!r.ok) { router.replace('/login'); return null; }
        return r.json();
      })
      .then((data) => {
        if (data) {
          const { accessToken, ...dbUserFields } = data;
          setDbUser(dbUserFields);
          setToken(accessToken);
        }
      })
      .catch(() => router.replace('/login'));
  }, [hasHydrated, router, setDbUser]);

  // Fetch user
  useQuery({
    queryKey: ['github-user', token],
    enabled: !!token && !user,
    queryFn: async () => { const u = await fetchAuthUser(token!); setUser(u); return u; },
  });

  // Fetch repos
  const { isLoading, isError, error, refetch } = useQuery({
    queryKey: ['github-repos', token],
    enabled: !!token,
    staleTime: 1000 * 60 * 5,
    queryFn: async () => { const data = await fetchAllRepos(token!); setRepos(data); return data; },
  });

  // ── View resolution ────────────────────────────────
  const isOssView = selectedFolderId === VIRTUAL_OSS_ID;
  const selectedFolder = !isOssView
    ? (folders.find((f) => f.id === selectedFolderId) ?? null)
    : null;

  const baseRepos: GitHubRepo[] = isOssView
    ? repos.filter((r) => ossRepoIds.includes(r.id))
    : selectedFolder
      ? repos.filter((r) => selectedFolder.repoIds.includes(r.id))
      : repos;

  const filtered = baseRepos.filter((r) =>
    r.name.toLowerCase().includes(search.toLowerCase())
  );

  // ── Selection helpers ──────────────────────────────
  function toggleSelect(id: number) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  }

  function toggleSelectAll() {
    if (selectedIds.size === filtered.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filtered.map((r) => r.id)));
    }
  }

  function exitSelectMode() {
    setSelectMode(false);
    setSelectedIds(new Set());
  }

  // ── Visibility toggle (single) ─────────────────────
  const handleVisibilityToggle = useCallback(async (repo: GitHubRepo) => {
    if (!token || !user) return;

    if (repo.fork) {
      toast(
        `"${repo.name}" is a fork. GitHub doesn't allow making forks private directly.`,
        'info',
        6000,
        { label: 'Open on GitHub →', href: repo.html_url },
      );
      return;
    }

    const { editable, reason } = checkRepoEditable(repo, user.login);
    if (!editable) {
      const label = reason === 'archived' ? 'archived repo' : 'org repo';
      toast(`Cannot change visibility — "${repo.name}" is a ${label}`, 'info');
      return;
    }

    const makePrivate = repo.visibility === 'public';
    try {
      const newVis = await updateRepoVisibility(token, repo.full_name, makePrivate);
      updateRepo(repo.id, { visibility: newVis });
      toast(`"${repo.name}" is now ${newVis}`, 'success');
    } catch {
      toast('Failed to update visibility — check token permissions', 'error');
    }
  }, [token, user, updateRepo]);

  // ── Bulk visibility ────────────────────────────────
  async function handleBulkVisibility(makePrivate: boolean) {
    if (!token || !user || selectedIds.size === 0) return;
    setBulkLoading(true);

    const targets = repos.filter((r) => selectedIds.has(r.id));
    let successCount = 0;
    let failCount = 0;
    let skipCount = 0;
    let forkSkipCount = 0;

    for (const repo of targets) {
      if (repo.fork) {
        forkSkipCount++;
        skipCount++;
        continue;
      }
      const { editable } = checkRepoEditable(repo, user.login);
      if (!editable) {
        skipCount++;
        continue;
      }
      try {
        const newVis = await updateRepoVisibility(token, repo.full_name, makePrivate);
        updateRepo(repo.id, { visibility: newVis });
        successCount++;
      } catch {
        failCount++;
      }
      await sleep(100);
    }

    setBulkLoading(false);
    exitSelectMode();

    if (successCount > 0)
      toast(
        `${successCount} repo${successCount > 1 ? 's' : ''} made ${makePrivate ? 'private' : 'public'}` +
        (skipCount > 0 ? `, ${skipCount} skipped (${forkSkipCount > 0 ? 'forks/' : ''}org repos/archived)` : ''),
        'success'
      );
    if (failCount > 0)
      toast(`${failCount} repo${failCount > 1 ? 's' : ''} failed — check token permissions`, 'error');
    if (successCount === 0 && failCount === 0 && skipCount > 0)
      toast(`All ${skipCount} selected repos were skipped (${forkSkipCount > 0 ? 'forks/' : ''}org repos/archived)`, 'info');
  }

  async function handleLogout() {
    await fetch(`${SERVER_URL}/api/auth/logout`, { method: 'POST', credentials: 'include' });
    logout();
    router.replace('/login');
  }

  const viewTitle = isOssView
    ? 'Open Source'
    : selectedFolder
      ? selectedFolder.name
      : 'All Repositories';

  const isAllSelected = filtered.length > 0 && selectedIds.size === filtered.length;

  if (!hasHydrated) return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--background))]">
      <Loader2 size={28} className="animate-spin text-[hsl(var(--primary))]" />
    </div>
  );

  if (!dbUser && !token) return null;

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">

      {/* ── Header ─────────────────────────────────────── */}
      <header className="header">
        <div className="flex items-center gap-6">
          <div className="header-brand">
            <GitBranch size={22} className="text-[hsl(var(--primary))]" />
            <span>Git-Folio</span>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            <span className="text-[hsl(var(--primary))] font-medium">Dashboard</span>
            <Button variant="ghost" size="sm" asChild>
              <a href="/readme-builder" className="flex items-center gap-1.5">
                <FileText size={14} /> README Builder
              </a>
            </Button>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          {user && (
            <div className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={user.avatar_url} alt={user.login}
                className="w-7 h-7 rounded-full border border-[hsl(var(--border))]" />
              <span className="font-medium text-[hsl(var(--foreground))]">
                {user.name ?? user.login}
              </span>
            </div>
          )}
          <button onClick={handleLogout}
            className="btn btn-ghost btn-sm flex items-center gap-1.5" title="Logout">
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      {/* ── Body ───────────────────────────────────────── */}
      <div className="max-w-6xl mx-auto px-4 py-8 flex gap-8">

        {/* Left sidebar */}
        <FolderSidebar
          selectedFolderId={selectedFolderId}
          onSelectFolder={(id) => { setSelectedFolderId(id); setSearch(''); exitSelectMode(); }}
          onCreateFolder={() => setCreateModalOpen(true)}
        />

        {/* Right panel */}
        <section className="flex-1 min-w-0">

          {/* Top bar */}
          <div className="flex items-center justify-between mb-5 gap-4">
            <div>
              <h1 className="text-xl font-bold tracking-tight flex items-center gap-2">
                {isOssView
                  ? <><Globe size={18} className="text-[hsl(var(--primary))]" />{viewTitle}</>
                  : selectedFolder
                    ? <><FolderOpen size={18} className="text-[hsl(var(--primary))]" />{viewTitle}</>
                    : viewTitle}
              </h1>
              {!isLoading && (
                <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">
                  {filtered.length} of {repos.length} repos
                  {search && ` matching "${search}"`}
                </p>
              )}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {selectedFolder && !selectMode && (
                <button onClick={() => setAssignModalOpen(true)}
                  className="btn btn-primary btn-sm flex items-center gap-1.5">
                  <Plus size={13} /> Add Repos
                </button>
              )}
              {/* Select mode toggle */}
              {!isOssView && (
                <button
                  onClick={() => { setSelectMode((v) => !v); setSelectedIds(new Set()); }}
                  className={cn(
                    'btn btn-sm flex items-center gap-1.5',
                    selectMode ? 'btn-primary' : 'btn-secondary'
                  )}
                >
                  {selectMode ? <CheckSquare size={13} /> : <Square size={13} />}
                  Select
                </button>
              )}
              <button onClick={() => refetch()}
                className="btn btn-secondary btn-sm flex items-center gap-1.5"
                disabled={isLoading} title="Refresh repos">
                <RefreshCw size={13} className={isLoading ? 'animate-spin' : ''} />
                Refresh
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="relative mb-5">
            <Search size={15}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]" />
            <input type="text" className="input w-full pl-9"
              placeholder={
                isOssView ? 'Filter open source repos…'
                  : selectedFolder ? `Filter ${selectedFolder.name} repos…`
                    : 'Filter repositories by name…'
              }
              value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>

          {/* Select-all bar */}
          {selectMode && filtered.length > 0 && (
            <div className="flex items-center gap-3 mb-4 px-3 py-2 rounded-lg bg-[hsl(var(--secondary))]">
              <Checkbox
                checked={isAllSelected}
                onChange={toggleSelectAll}
                label={isAllSelected ? 'Deselect all' : `Select all (${filtered.length})`}
              />
            </div>
          )}

          {/* Loading */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center py-20 gap-3 text-[hsl(var(--muted-foreground))]">
              <Loader2 size={30} className="animate-spin text-[hsl(var(--primary))]" />
              <p className="text-sm">Fetching all repositories…</p>
            </div>
          )}

          {/* Error */}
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
              {selectedFolder && selectedFolder.repoIds.length === 0 && !search && (
                <div className="text-center py-16 flex flex-col items-center gap-3">
                  <FolderOpen size={36} className="text-[hsl(var(--muted-foreground)/0.4)]" />
                  <p className="text-sm text-[hsl(var(--muted-foreground))]">This folder is empty.</p>
                  <button onClick={() => setAssignModalOpen(true)}
                    className="btn btn-primary btn-sm flex items-center gap-1.5">
                    <Plus size={13} /> Add Repos
                  </button>
                </div>
              )}

              {filtered.length === 0 &&
                (search || (selectedFolder && selectedFolder.repoIds.length > 0) || isOssView) && (
                  <div className="text-center py-14 text-[hsl(var(--muted-foreground))] text-sm">
                    {search
                      ? `No repositories matching "${search}"`
                      : isOssView
                        ? 'No repos flagged as Open Source yet.'
                        : 'No repositories found.'}
                  </div>
                )}

              {filtered.length > 0 && (
                <div className="grid gap-2.5">
                  {filtered.map((repo) => (
                    <RepoCard
                      key={repo.id}
                      repo={repo}
                      isOss={ossRepoIds.includes(repo.id)}
                      isFork={repo.fork}
                      inFolder={!!selectedFolder}
                      selectMode={selectMode}
                      selected={selectedIds.has(repo.id)}
                      onToggleSelect={() => toggleSelect(repo.id)}
                      onToggleOSS={() => {
                        toggleOSS(repo.id);
                        const wasOss = ossRepoIds.includes(repo.id);
                        toast(
                          wasOss ? `"${repo.name}" removed from OSS` : `"${repo.name}" marked as OSS`,
                          'success'
                        );
                      }}
                      onToggleVisibility={() => handleVisibilityToggle(repo)}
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

      {/* ── Bulk action bar ─────────────────────────────── */}
      {selectMode && (
        <div className={cn(
          'fixed bottom-0 inset-x-0 z-40 border-t border-[hsl(var(--border))]',
          'bg-[hsl(var(--card))] px-6 py-4',
          'flex items-center justify-between gap-4 shadow-2xl'
        )}>
          <span className="text-sm font-medium text-[hsl(var(--foreground))]">
            {selectedIds.size > 0
              ? `${selectedIds.size} repo${selectedIds.size > 1 ? 's' : ''} selected`
              : 'Select repos to manage visibility'}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handleBulkVisibility(false)}
              disabled={selectedIds.size === 0 || bulkLoading}
              className="btn btn-secondary btn-sm flex items-center gap-1.5 disabled:opacity-50"
            >
              {bulkLoading ? <Loader2 size={12} className="animate-spin" /> : <Globe size={12} />}
              Make Public
            </button>
            <button
              onClick={() => handleBulkVisibility(true)}
              disabled={selectedIds.size === 0 || bulkLoading}
              className="btn btn-secondary btn-sm flex items-center gap-1.5 disabled:opacity-50"
            >
              {bulkLoading ? <Loader2 size={12} className="animate-spin" /> : <Lock size={12} />}
              Make Private
            </button>
            <button onClick={exitSelectMode} className="btn btn-ghost btn-sm">
              <X size={13} /> Cancel
            </button>
          </div>
        </div>
      )}

      {/* ── Modals ─────────────────────────────────────── */}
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

// ── RepoCard ──────────────────────────────────────────────────────────────────

interface RepoCardProps {
  repo: GitHubRepo;
  isOss: boolean;
  isFork: boolean;
  inFolder: boolean;
  selectMode: boolean;
  selected: boolean;
  onToggleSelect: () => void;
  onToggleOSS: () => void;
  onToggleVisibility: () => void;
  onRemove?: () => void;
}

function RepoCard({
  repo, isOss, isFork, inFolder, selectMode, selected,
  onToggleSelect, onToggleOSS, onToggleVisibility, onRemove,
}: RepoCardProps) {
  const isPrivate = repo.visibility === 'private';

  return (
    <div
      className={cn(
        'feature-card flex items-center gap-3 group relative transition-all',
        selected && 'ring-1 ring-[hsl(var(--primary)/0.5)] bg-[hsl(var(--primary)/0.05)]'
      )}
    >
      {/* Checkbox (select mode) */}
      {selectMode && (
        <div className="shrink-0" onClick={(e) => e.stopPropagation()}>
          <Checkbox checked={selected} onChange={onToggleSelect} />
        </div>
      )}

      {/* Link area */}
      <a
        href={repo.html_url}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 flex-col sm:flex-row sm:items-center gap-2 min-w-0 no-underline"
        onClick={(e) => { if (selectMode) { e.preventDefault(); onToggleSelect(); } }}
      >
        {/* Left: name + badges */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
            <span className="font-semibold text-sm text-[hsl(var(--foreground))] group-hover:text-[hsl(var(--primary))] transition-colors">
              {repo.name}
            </span>
            {/* Fork badge */}
            {isFork && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-[hsl(var(--muted-foreground)/0.12)] text-[hsl(var(--muted-foreground))] border border-[hsl(var(--border))]">
                <GitFork size={9} /> Fork
              </span>
            )}
            {/* OSS badge */}
            {isOss && (
              <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                <Globe size={9} /> OSS
              </span>
            )}
          </div>
          {repo.description && (
            <p className="text-xs text-[hsl(var(--muted-foreground))] line-clamp-1">
              {repo.description}
            </p>
          )}
        </div>

        {/* Right: language + stars */}
        <div className="flex items-center gap-3 text-xs text-[hsl(var(--muted-foreground))] shrink-0">
          {repo.language && (
            <span className="flex items-center gap-1">
              <Code2 size={11} /> {repo.language}
            </span>
          )}
          <span className="flex items-center gap-1">
            <Star size={11} className="text-yellow-500" />
            {repo.stargazers_count.toLocaleString()}
          </span>
        </div>
      </a>

      {/* Action buttons — right side */}
      {!selectMode && (
        <div className="flex items-center gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
          {/* OSS toggle */}
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleOSS(); }}
            title={isOss ? 'Remove OSS flag' : 'Mark as OSS'}
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors',
              isOss
                ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 hover:bg-emerald-500/25'
                : 'bg-transparent text-[hsl(var(--muted-foreground))] border-[hsl(var(--border))] hover:text-emerald-400 hover:border-emerald-500/30'
            )}
          >
            <Globe size={11} />
            {isOss ? 'OSS' : 'Mark OSS'}
          </button>

          {/* Visibility toggle */}
          <button
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); onToggleVisibility(); }}
            title={isFork ? 'Forks cannot be made private' : (isPrivate ? 'Make public' : 'Make private')}
            className={cn(
              'flex items-center gap-1 px-2 py-1 rounded text-[11px] font-medium border transition-colors',
              isFork
                ? 'opacity-40 cursor-not-allowed bg-transparent text-[hsl(var(--muted-foreground))] border-[hsl(var(--border))]'
                : isPrivate
                  ? 'bg-[hsl(var(--muted-foreground)/0.1)] text-[hsl(var(--muted-foreground))] border-[hsl(var(--border))] hover:text-[hsl(var(--foreground))]'
                  : 'bg-[hsl(var(--primary)/0.1)] text-[hsl(var(--primary))] border-[hsl(var(--primary)/0.3)] hover:bg-[hsl(var(--primary)/0.2)]'
            )}
          >
            {isPrivate ? <Lock size={11} /> : <Globe size={11} />}
            {isPrivate ? 'Private' : 'Public'}
          </button>
        </div>
      )}

      {/* Remove from folder X */}
      {!selectMode && inFolder && onRemove && (
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); onRemove(); }}
          className="shrink-0 p-1 rounded text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--destructive))] hover:bg-[hsl(var(--destructive)/0.1)] transition-colors opacity-0 group-hover:opacity-100"
          title="Remove from folder"
        >
          <X size={13} />
        </button>
      )}
    </div>
  );
}
