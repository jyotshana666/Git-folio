'use client';

import { useEffect, useState, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useQuery } from '@tanstack/react-query';
import {
  FileText,
  Copy,
  ExternalLink,
  Eye,
  GitBranch,
  LogOut,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Globe,
  ChevronDown,
  ChevronRight,
} from 'lucide-react';
import { useGitHubStore, type GitHubRepo } from '@/store/use-github-store';
import { fetchAuthUser, fetchAllRepos } from '@/lib/github';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { MarkdownPreview } from '@/components/markdown-preview';
import { toast } from '@/components/ui/toaster';
import {
  generateGitFolioSection,
  hasGitFolioSection,
  replaceGitFolioSection,
  insertGitFolioSection,
  type InsertPosition,
  type FolderSection,
} from '@/lib/readme-generator';
import {
  fetchProfileReadme,
  publishProfileReadme,
  type ReadmeFile,
} from '@/lib/readme-github';
import { cn } from '@/lib/utils';

const SERVER_URL = process.env.NEXT_PUBLIC_SERVER_URL ?? 'http://localhost:3001';

// ── Types ─────────────────────────────────────────────────────────────────────

interface FolderState {
  folderId: string;
  folderName: string;
  included: boolean;
  expanded: boolean;
  /** repoId → included */
  repoStates: Record<number, boolean>;
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function ReadmeBuilderPage() {
  const router = useRouter();
  const { token, user, repos, folders, ossRepoIds, hasHydrated, logout, setUser, setRepos, setDbUser, setToken } = useGitHubStore();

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
  }, [hasHydrated, router, setDbUser, setToken]);

  // user is not persisted — re-fetch if token exists but user is null
  useQuery({
    queryKey: ['github-user', token],
    enabled: !!token && !user,
    queryFn: async () => {
      const u = await fetchAuthUser(token!);
      setUser(u);
      return u;
    },
  });

  // repos are not persisted — re-fetch if token exists but store is empty
  useQuery({
    queryKey: ['github-repos', token],
    enabled: !!token && repos.length === 0,
    queryFn: async () => {
      const fetched = await fetchAllRepos(token!);
      setRepos(fetched);
      return fetched;
    },
  });

  // ── Folder / repo selection state ──────────────────────────────────────────
  const [folderStates, setFolderStates] = useState<FolderState[]>([]);

  // Initialise folderStates when folders or repos load
  useEffect(() => {
    setFolderStates(
      folders.map((f) => {
        const repoStates: Record<number, boolean> = {};
        f.repoIds.forEach((rid) => {
          const repo = repos.find((r) => r.id === rid);
          // Private repos default to excluded; unresolved ids default to false
          repoStates[rid] = repo ? repo.visibility === 'public' : false;
        });
        return {
          folderId: f.id,
          folderName: f.name,
          included: true,
          expanded: true,
          repoStates,
        };
      }),
    );
  // Re-run when folders or repos change (repos arrive after folders on fresh load)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [folders, repos]);

  function toggleFolder(folderId: string) {
    setFolderStates((prev) =>
      prev.map((fs) =>
        fs.folderId === folderId ? { ...fs, included: !fs.included } : fs,
      ),
    );
  }

  function toggleFolderExpanded(folderId: string) {
    setFolderStates((prev) =>
      prev.map((fs) =>
        fs.folderId === folderId ? { ...fs, expanded: !fs.expanded } : fs,
      ),
    );
  }

  function toggleRepo(folderId: string, repoId: number, isPrivate: boolean) {
    if (isPrivate) return; // private repos cannot be toggled
    setFolderStates((prev) =>
      prev.map((fs) => {
        if (fs.folderId !== folderId) return fs;
        return {
          ...fs,
          repoStates: {
            ...fs.repoStates,
            [repoId]: !fs.repoStates[repoId],
          },
        };
      }),
    );
  }

  // ── Derived: selected sections for generator ───────────────────────────────
  const selectedSections = useMemo<FolderSection[]>(() => {
    return folderStates
      .filter((fs) => fs.included)
      .map((fs) => {
        const folder = folders.find((f) => f.id === fs.folderId);
        if (!folder) return null;
        const selectedRepos = folder.repoIds
          .filter((rid) => fs.repoStates[rid])
          .map((rid) => repos.find((r) => r.id === rid))
          .filter((r): r is GitHubRepo => !!r);
        return { folderName: fs.folderName, repos: selectedRepos };
      })
      .filter((s): s is FolderSection => s !== null && s.repos.length > 0);
  }, [folderStates, folders, repos]);

  const generatedSection = useMemo(
    () => generateGitFolioSection(selectedSections),
    [selectedSections],
  );

  // ── README fetch ───────────────────────────────────────────────────────────
  const [readmeFile, setReadmeFile] = useState<ReadmeFile | null>(null);
  const [readmeLoading, setReadmeLoading] = useState(false);
  const [readmeError, setReadmeError] = useState<string | null>(null);

  const fetchReadme = useCallback(async () => {
    if (!token || !user?.login) return;
    console.log('[ReadmeBuilder] Fetching profile README for login:', user.login);
    setReadmeLoading(true);
    setReadmeError(null);
    try {
      const file = await fetchProfileReadme(token, user.login);
      setReadmeFile(file);
    } catch (e) {
      setReadmeError((e as Error).message ?? 'Failed to fetch README');
    } finally {
      setReadmeLoading(false);
    }
  }, [token, user?.login]);

  useEffect(() => { fetchReadme(); }, [fetchReadme]);

  const hasExisting = readmeFile ? hasGitFolioSection(readmeFile.content) : false;

  // ── Insert position (new insert only) ─────────────────────────────────────
  const [insertPosition, setInsertPosition] = useState<InsertPosition>('end');

  // ── Preview tab ────────────────────────────────────────────────────────────
  const [previewTab, setPreviewTab] = useState<'section' | 'full'>('section');

  const fullPreviewContent = useMemo(() => {
    if (!readmeFile) return generatedSection;
    if (!generatedSection) return readmeFile.content;
    if (hasExisting) return replaceGitFolioSection(readmeFile.content, generatedSection);
    return insertGitFolioSection(readmeFile.content, generatedSection, insertPosition);
  }, [readmeFile, generatedSection, hasExisting, insertPosition]);

  // ── Publish ────────────────────────────────────────────────────────────────
  const [publishing, setPublishing] = useState(false);

  async function handlePublish() {
    if (!token || !user || !readmeFile || !generatedSection) return;
    setPublishing(true);
    try {
      const newContent = hasExisting
        ? replaceGitFolioSection(readmeFile.content, generatedSection)
        : insertGitFolioSection(readmeFile.content, generatedSection, insertPosition);

      const htmlUrl = await publishProfileReadme(
        token,
        user.login,
        newContent,
        readmeFile.sha,
      );

      // Refresh local copy
      setReadmeFile((prev) =>
        prev ? { ...prev, content: newContent, html_url: htmlUrl } : prev,
      );

      toast('README updated successfully', 'success', 6000, {
        label: 'View on GitHub →',
        href: `https://github.com/${user.login}/${user.login}`,
      });
    } catch (e) {
      toast((e as Error).message ?? 'Failed to publish README', 'error');
    } finally {
      setPublishing(false);
    }
  }

  // ── Copy to clipboard ──────────────────────────────────────────────────────
  async function handleCopy() {
    if (!generatedSection) return;
    await navigator.clipboard.writeText(generatedSection);
    toast('Copied to clipboard ✅', 'success');
  }

  function handleLogout() { logout(); router.replace('/'); }

  if (!hasHydrated) return (
    <div className="min-h-screen flex items-center justify-center bg-[hsl(var(--background))]">
      <Loader2 size={28} className="animate-spin text-[hsl(var(--primary))]" />
    </div>
  );

  if (!token) return null;

  // ── Render ─────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">

      {/* Header */}
      <header className="header">
        <div className="flex items-center gap-6">
          <div className="header-brand">
            <GitBranch size={22} className="text-[hsl(var(--primary))]" />
            <span>Git-Folio</span>
          </div>
          <nav className="flex items-center gap-4 text-sm">
            <a
              href="/dashboard"
              className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
            >
              Dashboard
            </a>
            <span className="text-[hsl(var(--primary))] font-medium flex items-center gap-1.5">
              <FileText size={14} /> README Builder
            </span>
          </nav>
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
            <LogOut size={14} /> Logout
          </button>
        </div>
      </header>

      {/* Body: two-panel split */}
      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6 min-h-[calc(100vh-65px)]">

        {/* ── Left: Selection panel ──────────────────────────────────────── */}
        <aside className="w-80 shrink-0 flex flex-col gap-5">
          <div>
            <h1 className="text-lg font-bold tracking-tight flex items-center gap-2">
              <FileText size={18} className="text-[hsl(var(--primary))]" />
              README Builder
            </h1>
            <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">
              Select folders and repos to include in your profile README.
            </p>
          </div>

          {/* README status */}
          <div className={cn(
            'flex items-start gap-2 px-3 py-2.5 rounded-lg border text-xs',
            readmeLoading
              ? 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]'
              : readmeError
                ? 'border-[hsl(var(--destructive)/0.4)] text-[hsl(var(--destructive))]'
                : readmeFile
                  ? hasExisting
                    ? 'border-[hsl(var(--primary)/0.3)] bg-[hsl(var(--primary)/0.05)] text-[hsl(var(--primary))]'
                    : 'border-emerald-500/30 bg-emerald-500/5 text-emerald-400'
                  : 'border-[hsl(var(--border))] text-[hsl(var(--muted-foreground))]',
          )}>
            {readmeLoading ? (
              <><Loader2 size={13} className="animate-spin shrink-0 mt-0.5" /> Fetching profile README…</>
            ) : readmeError ? (
              <><AlertCircle size={13} className="shrink-0 mt-0.5" /> {readmeError}</>
            ) : readmeFile ? (
              hasExisting ? (
                <><CheckCircle2 size={13} className="shrink-0 mt-0.5" /> Existing GIT-FOLIO section found — will update it.</>
              ) : (
                <><CheckCircle2 size={13} className="shrink-0 mt-0.5" /> Profile README found — will insert new section.</>
              )
            ) : (
              <><AlertCircle size={13} className="shrink-0 mt-0.5" /> No profile README found at <span className="font-mono">{user?.login}/{user?.login}</span>.</>
            )}
          </div>

          {/* Insert position (only when no existing marker) */}
          {readmeFile && !hasExisting && (
            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-medium text-[hsl(var(--muted-foreground))]">Insert position</p>
              {(['after-intro', 'after-stack', 'end'] as InsertPosition[]).map((pos) => {
                const labels: Record<InsertPosition, string> = {
                  'after-intro': 'After Introduction',
                  'after-stack': 'After Tech Stack',
                  'end': 'At the end',
                };
                return (
                  <label key={pos} className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="radio"
                      name="insert-position"
                      value={pos}
                      checked={insertPosition === pos}
                      onChange={() => setInsertPosition(pos)}
                      className="accent-[hsl(var(--primary))]"
                    />
                    <span className="text-xs text-[hsl(var(--foreground))]">{labels[pos]}</span>
                  </label>
                );
              })}
            </div>
          )}

          {/* Folder list */}
          {folders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 gap-2 text-center">
              <p className="text-sm text-[hsl(var(--muted-foreground))]">No folders yet.</p>
              <p className="text-xs text-[hsl(var(--muted-foreground)/0.7)]">
                Create folders in the Dashboard first.
              </p>
              <a href="/dashboard" className="btn btn-primary btn-sm mt-2">Go to Dashboard</a>
            </div>
          ) : (
            <div className="flex flex-col gap-2 overflow-y-auto">
              {folderStates.map((fs) => {
                const folder = folders.find((f) => f.id === fs.folderId);
                if (!folder) return null;

                const folderRepos = folder.repoIds
                  .map((rid) => repos.find((r) => r.id === rid))
                  .filter((r): r is GitHubRepo => !!r);

                return (
                  <div key={fs.folderId} className="rounded-lg border border-[hsl(var(--border))] overflow-hidden">
                    {/* Folder header */}
                    <div className="flex items-center gap-2 px-3 py-2.5 bg-[hsl(var(--secondary))]">
                      <Checkbox
                        checked={fs.included}
                        onChange={() => toggleFolder(fs.folderId)}
                      />
                      <button
                        className="flex items-center gap-1.5 flex-1 text-left min-w-0"
                        onClick={() => toggleFolderExpanded(fs.folderId)}
                      >
                        {fs.expanded
                          ? <ChevronDown size={13} className="text-[hsl(var(--muted-foreground))] shrink-0" />
                          : <ChevronRight size={13} className="text-[hsl(var(--muted-foreground))] shrink-0" />
                        }
                        <span className={cn(
                          'text-sm font-semibold truncate',
                          fs.included
                            ? 'text-[hsl(var(--foreground))]'
                            : 'text-[hsl(var(--muted-foreground))] line-through',
                        )}>
                          {fs.folderName}
                        </span>
                        <span className="text-xs text-[hsl(var(--muted-foreground))] shrink-0 ml-auto">
                          {folderRepos.length}
                        </span>
                      </button>
                    </div>

                    {/* Repo list */}
                    {fs.expanded && (
                      <div className="divide-y divide-[hsl(var(--border))]">
                        {folderRepos.length === 0 ? (
                          <p className="px-4 py-2.5 text-xs text-[hsl(var(--muted-foreground))]">
                            No repos in this folder.
                          </p>
                        ) : (
                          folderRepos.map((repo) => {
                            const isPrivate = repo.visibility === 'private';
                            const isOss = ossRepoIds.includes(repo.id);
                            const checked = !isPrivate && !!fs.repoStates[repo.id];

                            return (
                              <div
                                key={repo.id}
                                className={cn(
                                  'flex items-center gap-2 px-4 py-2',
                                  isPrivate && 'opacity-40',
                                )}
                                title={isPrivate ? 'Private repo — excluded from README' : undefined}
                              >
                                <Checkbox
                                  checked={checked}
                                  onChange={() => toggleRepo(fs.folderId, repo.id, isPrivate)}
                                  className={isPrivate ? 'pointer-events-none' : ''}
                                />
                                <span className={cn(
                                  'text-xs flex-1 truncate',
                                  checked
                                    ? 'text-[hsl(var(--foreground))]'
                                    : 'text-[hsl(var(--muted-foreground))]',
                                )}>
                                  {repo.name}
                                </span>
                                {isOss && (
                                  <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
                                    <Globe size={8} /> OSS
                                  </span>
                                )}
                                {isPrivate && (
                                  <Badge variant="secondary" className="text-[9px] px-1.5 py-0.5 shrink-0">
                                    Private
                                  </Badge>
                                )}
                              </div>
                            );
                          })
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </aside>

        {/* ── Right: Preview + actions ───────────────────────────────────── */}
        <section className="flex-1 min-w-0 flex flex-col gap-4">

          {/* Action bar */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-1 p-1 rounded-lg bg-[hsl(var(--secondary))] border border-[hsl(var(--border))]">
              <button
                onClick={() => setPreviewTab('section')}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors',
                  previewTab === 'section'
                    ? 'bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-sm'
                    : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]',
                )}
              >
                <FileText size={12} /> Generated Section
              </button>
              <button
                onClick={() => setPreviewTab('full')}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-colors',
                  previewTab === 'full'
                    ? 'bg-[hsl(var(--card))] text-[hsl(var(--foreground))] shadow-sm'
                    : 'text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]',
                )}
              >
                <Eye size={12} /> Full README Preview
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopy}
                disabled={!generatedSection}
                className="btn btn-secondary btn-sm flex items-center gap-1.5 disabled:opacity-40"
              >
                <Copy size={13} /> Copy Section
              </button>
              <button
                onClick={handlePublish}
                disabled={!generatedSection || !readmeFile || publishing || readmeLoading}
                className="btn btn-primary btn-sm flex items-center gap-1.5 disabled:opacity-40"
              >
                {publishing
                  ? <Loader2 size={13} className="animate-spin" />
                  : <ExternalLink size={13} />
                }
                {publishing ? 'Publishing…' : 'Publish to GitHub'}
              </button>
            </div>
          </div>

          {/* Preview pane */}
          <div className="flex-1 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden flex flex-col">
            {/* Pane header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[hsl(var(--border))] bg-[hsl(var(--secondary)/0.5)]">
              <span className="text-xs font-medium text-[hsl(var(--muted-foreground))]">
                {previewTab === 'section' ? 'Live Preview — GIT-FOLIO Section' : 'Live Preview — Full README'}
              </span>
              {selectedSections.length > 0 && (
                <span className="text-xs text-[hsl(var(--muted-foreground))]">
                  {selectedSections.length} folder{selectedSections.length !== 1 ? 's' : ''},{' '}
                  {selectedSections.reduce((s, sec) => s + sec.repos.length, 0)} repos
                </span>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 overflow-auto p-5">
              {previewTab === 'section' ? (
                generatedSection ? (
                  <MarkdownPreview
                    markdown={generatedSection}
                    className="prose-readme"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-16">
                    <FileText size={32} className="text-[hsl(var(--muted-foreground)/0.3)]" />
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">
                      Select folders and repos on the left to generate your README section.
                    </p>
                  </div>
                )
              ) : (
                fullPreviewContent ? (
                  <MarkdownPreview
                    markdown={fullPreviewContent}
                    className="prose-readme"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center h-full gap-3 text-center py-16">
                    <Eye size={32} className="text-[hsl(var(--muted-foreground)/0.3)]" />
                    <p className="text-sm text-[hsl(var(--muted-foreground))]">
                      {readmeLoading ? 'Fetching README…' : 'No content to preview.'}
                    </p>
                  </div>
                )
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
