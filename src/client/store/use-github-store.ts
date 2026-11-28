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
}

export interface Folder {
  id: string;
  name: string;
  repoIds: number[];
}

interface GitHubStore {
  // Auth
  token: string | null;
  user: GitHubUser | null;
  repos: GitHubRepo[];
  setToken: (token: string) => void;
  setUser: (user: GitHubUser) => void;
  setRepos: (repos: GitHubRepo[]) => void;
  logout: () => void;

  // Folders
  folders: Folder[];
  createFolder: (name: string) => string; // returns new folder id
  deleteFolder: (id: string) => void;
  renameFolder: (id: string, newName: string) => void;
  addReposToFolder: (folderId: string, repoIds: number[]) => void;
  removeRepoFromFolder: (folderId: string, repoId: number) => void;
}

export const useGitHubStore = create<GitHubStore>()(
  persist(
    (set, get) => ({
      // ── Auth ──────────────────────────────────────────────
      token: null,
      user: null,
      repos: [],
      setToken: (token) => set({ token }),
      setUser: (user) => set({ user }),
      setRepos: (repos) => set({ repos }),
      logout: () => set({ token: null, user: null, repos: [], folders: [] }),

      // ── Folders ───────────────────────────────────────────
      folders: [],

      createFolder: (name) => {
        const id = nanoid();
        set((s) => ({ folders: [...s.folders, { id, name: name.trim(), repoIds: [] }] }));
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
            const merged = Array.from(new Set([...f.repoIds, ...repoIds]));
            return { ...f, repoIds: merged };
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
    }),
    {
      name: 'git-folio-storage',
      // persist token + folders only (repos are re-fetched)
      partialize: (state) => ({ token: state.token, folders: state.folders }),
    }
  )
);
