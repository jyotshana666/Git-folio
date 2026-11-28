'use client';

import { useState } from 'react';
import { Folder, Plus, Trash2, Pencil, Check, X, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useGitHubStore, type Folder as FolderType } from '@/store/use-github-store';

// Special virtual folder IDs (not persisted)
export const VIRTUAL_OSS_ID = '__oss__';

interface FolderSidebarProps {
  selectedFolderId: string | null;
  onSelectFolder: (id: string | null) => void;
  onCreateFolder: () => void;
}

export function FolderSidebar({
  selectedFolderId,
  onSelectFolder,
  onCreateFolder,
}: FolderSidebarProps) {
  const { folders, repos, ossRepoIds, deleteFolder, renameFolder } = useGitHubStore();
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renameValue, setRenameValue] = useState('');
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  function startRename(folder: FolderType) {
    setRenamingId(folder.id);
    setRenameValue(folder.name);
  }

  function commitRename(id: string) {
    if (renameValue.trim()) renameFolder(id, renameValue.trim());
    setRenamingId(null);
  }

  function handleDeleteConfirm(id: string) {
    deleteFolder(id);
    if (selectedFolderId === id) onSelectFolder(null);
    setDeleteConfirmId(null);
  }

  const sidebarItem = (
    id: string | null,
    label: string,
    icon: React.ReactNode,
    count?: number
  ) => (
    <button
      onClick={() => onSelectFolder(id)}
      className={cn(
        'flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
        selectedFolderId === id
          ? 'bg-[hsl(var(--primary)/0.15)] text-[hsl(var(--primary))] font-medium'
          : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))]'
      )}
    >
      {icon}
      <span className="flex-1 truncate">{label}</span>
      {count !== undefined && (
        <Badge variant="outline" className="ml-auto text-[10px] px-1.5 py-0 shrink-0">
          {count}
        </Badge>
      )}
    </button>
  );

  return (
    <aside className="w-60 shrink-0 flex flex-col gap-1 pr-4 border-r border-[hsl(var(--border))]">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
          Folders
        </span>
        <button
          onClick={onCreateFolder}
          className="btn btn-primary btn-sm flex items-center gap-1 px-2 py-1 text-xs"
          title="Create folder"
        >
          <Plus size={13} />
          New
        </button>
      </div>

      {/* ── Static entries ── */}
      {sidebarItem(null, 'All Repos', <Folder size={14} />, repos.length)}

      {/* Open Source virtual folder */}
      {sidebarItem(
        VIRTUAL_OSS_ID,
        'Open Source',
        <Globe size={14} />,
        ossRepoIds.length
      )}

      {/* Divider */}
      {folders.length > 0 && (
        <div className="my-1 border-t border-[hsl(var(--border))]" />
      )}

      {/* ── User folders ── */}
      {folders.map((folder) => (
        <div key={folder.id} className="group relative">
          {deleteConfirmId === folder.id ? (
            <div className="flex flex-col gap-2 px-3 py-2 rounded-lg bg-[hsl(var(--destructive)/0.1)] border border-[hsl(var(--destructive)/0.3)]">
              <p className="text-xs text-[hsl(var(--destructive))] leading-snug">
                Delete &ldquo;{folder.name}&rdquo;?
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleDeleteConfirm(folder.id)}
                  className="btn btn-danger btn-sm text-xs flex-1 py-1"
                >
                  Delete
                </button>
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  className="btn btn-secondary btn-sm text-xs flex-1 py-1"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : renamingId === folder.id ? (
            <div className="flex items-center gap-1 px-2 py-1.5 rounded-lg bg-[hsl(var(--secondary))]">
              <input
                autoFocus
                value={renameValue}
                onChange={(e) => setRenameValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') commitRename(folder.id);
                  if (e.key === 'Escape') setRenamingId(null);
                }}
                onBlur={() => commitRename(folder.id)}
                className="flex-1 bg-transparent text-sm outline-none text-[hsl(var(--foreground))] min-w-0"
              />
              <button
                onClick={() => commitRename(folder.id)}
                className="text-[hsl(var(--primary))] hover:opacity-80 p-0.5"
              >
                <Check size={13} />
              </button>
              <button
                onClick={() => setRenamingId(null)}
                className="text-[hsl(var(--muted-foreground))] hover:opacity-80 p-0.5"
              >
                <X size={13} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => onSelectFolder(folder.id)}
              className={cn(
                'flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-sm transition-colors',
                selectedFolderId === folder.id
                  ? 'bg-[hsl(var(--primary)/0.15)] text-[hsl(var(--primary))] font-medium'
                  : 'text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--secondary))] hover:text-[hsl(var(--foreground))]'
              )}
            >
              <Folder size={14} className="shrink-0" />
              <span className="flex-1 truncate">{folder.name}</span>
              <Badge variant="outline" className="ml-auto text-[10px] px-1.5 py-0 shrink-0">
                {folder.repoIds.length}
              </Badge>
            </button>
          )}

          {renamingId !== folder.id && deleteConfirmId !== folder.id && (
            <div className="absolute right-1 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center gap-0.5 bg-[hsl(var(--card))] pl-1 rounded">
              <button
                onClick={(e) => { e.stopPropagation(); startRename(folder); }}
                className="p-1 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors rounded"
                title="Rename folder"
              >
                <Pencil size={12} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); setDeleteConfirmId(folder.id); }}
                className="p-1 text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--destructive))] transition-colors rounded"
                title="Delete folder"
              >
                <Trash2 size={12} />
              </button>
            </div>
          )}
        </div>
      ))}

      {folders.length === 0 && (
        <p className="text-xs text-[hsl(var(--muted-foreground))] px-3 mt-1 leading-relaxed">
          No folders yet. Hit <strong>New</strong> to create one.
        </p>
      )}
    </aside>
  );
}
