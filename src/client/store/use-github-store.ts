'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { nanoid } from 'nanoid';

export interface GitHubUser {
  login: string;
  name: string | null;
  avatar_url: string;
  public_repos: number;
  private_repos?: number;
  bio: string | null;
  html_url: string;
}

/** User record from the Express/Prisma backend (OAuth session) */
export interface DbUser {
  id: string;
  login: string;
  name: string | null;
  avatar: string | null;
  accessToken: string;
}

export interface GitHubRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  visibility: 'public' | 'private';
  stargazers_count: number;
  html_url: string;
  updated_at: string;
  fork: boolean;
  archived: boolean;
  /** login of the repo owner (may differ from authed user for org repos) */
  owner_login: string;
}

export interface Folder {
  id: string;
  name: string;
  repoIds: number[];
}

interface GitHubStore {
  // ── Auth ──────────────────────────────────────────────
  token: string | null;
  user: GitHubUser | null;
  /** User from OAuth session (backend DB) */
  dbUser: DbUser | null;
  repos: GitHubRepo[];
  hasHydrated: boolean;
  setToken: (token: string) => void;
  setUser: (user: GitHubUser) => void;
  setDbUser: (user: DbUser | null) => void;
  setRepos: (repos: GitHubRepo[]) => void;
  updateRepo: (repoId: number, patch: Partial<GitHubRepo>) => void;
  logout: () => void;

  // ── Folders ───────────────────────────────────────────
  folders: Folder[];
  createFolder: (name: string) => string;
  deleteFolder: (id: string) => void;
  renameFolder: (id: string, newName: string) => void;
  addReposToFolder: (folderId: string, repoIds: number[]) => void;
  removeRepoFromFolder: (folderId: string, repoId: number) => void;

  // ── OSS ───────────────────────────────────────────────
  ossRepoIds: number[];
  toggleOSS: (repoId: number) => void;
}

export const useGitHubStore = create<GitHubStore>()(
  persist(
    (set) => ({
      // ── Auth ────────────────────────────────────────────
      token: null,
      user: null,
      dbUser: null,
      repos: [],
      hasHydrated: false,
      setToken: (token) => set({ token }),
      setUser: (user) => set({ user }),
      setDbUser: (dbUser) => set({ dbUser }),
      setRepos: (repos) => set({ repos }),
      updateRepo: (repoId, patch) =>
        set((s) => ({
          repos: s.repos.map((r) => (r.id === repoId ? { ...r, ...patch } : r)),
        })),
      logout: () =>
        set({ token: null, user: null, dbUser: null, repos: [], folders: [], ossRepoIds: [] }),

      // ── Folders ─────────────────────────────────────────
      folders: [],

      createFolder: (name) => {
        const id = nanoid();
        set((s) => ({
          folders: [...s.folders, { id, name: name.trim(), repoIds: [] }],
        }));
        return id;
      },

      deleteFolder: (id) =>
        set((s) => ({ folders: s.folders.filter((f) => f.id !== id) })),

      renameFolder: (id, newName) =>
        set((s) => ({
          folders: s.folders.map((f) =>
            f.id === id ? { ...f, name: newName.trim() } : f
          ),
        })),

      addReposToFolder: (folderId, repoIds) =>
        set((s) => ({
          folders: s.folders.map((f) => {
            if (f.id !== folderId) return f;
            return { ...f, repoIds: Array.from(new Set([...f.repoIds, ...repoIds])) };
          }),
        })),

      removeRepoFromFolder: (folderId, repoId) =>
        set((s) => ({
          folders: s.folders.map((f) =>
            f.id === folderId
              ? { ...f, repoIds: f.repoIds.filter((rid) => rid !== repoId) }
              : f
          ),
        })),

      // ── OSS ─────────────────────────────────────────────
      ossRepoIds: [],

      toggleOSS: (repoId) =>
        set((s) => ({
          ossRepoIds: s.ossRepoIds.includes(repoId)
            ? s.ossRepoIds.filter((id) => id !== repoId)
            : [...s.ossRepoIds, repoId],
        })),
    }),
    {
      name: 'git-folio-storage',
      partialize: (state) => ({
        token: state.token,
        folders: state.folders,
        ossRepoIds: state.ossRepoIds,
      }),
      onRehydrateStorage: () => (state) => {
        if (state) state.hasHydrated = true;
      },
    }
  )
);
