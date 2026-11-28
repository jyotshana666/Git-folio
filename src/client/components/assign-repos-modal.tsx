'use client';

import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { Dialog, DialogFooter } from '@/components/ui/dialog';
import { Checkbox } from '@/components/ui/checkbox';
import { Badge } from '@/components/ui/badge';
import { useGitHubStore, type GitHubRepo } from '@/store/use-github-store';

interface AssignReposModalProps {
  open: boolean;
  onClose: () => void;
  folderId: string;
  folderName: string;
}

export function AssignReposModal({ open, onClose, folderId, folderName }: AssignReposModalProps) {
  const { repos, folders, addReposToFolder } = useGitHubStore();
  const folder = folders.find((f) => f.id === folderId);
  const currentIds = new Set(folder?.repoIds ?? []);

  const [search, setSearch] = useState('');
  // Local selection state: start with current folder's repos pre-checked
  const [selected, setSelected] = useState<Set<number>>(() => new Set(folder?.repoIds ?? []));

  const filtered = useMemo(
    () =>
      repos.filter((r) =>
        r.name.toLowerCase().includes(search.toLowerCase())
      ),
    [repos, search]
  );

  function toggle(id: number) {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleConfirm() {
    // Replace folder's repoIds with current selection
    // We call addReposToFolder with all selected, then remove unselected
    // Easier: replace directly via store
    const store = useGitHubStore.getState();
    store.addReposToFolder(folderId, Array.from(selected));
    // Remove any repos that were previously in folder but now unselected
    const toRemove = [...currentIds].filter((id) => !selected.has(id));
    for (const rid of toRemove) {
      store.removeRepoFromFolder(folderId, rid);
    }
    setSearch('');
    onClose();
  }

  function handleClose() {
    // Reset to original state
    setSelected(new Set(folder?.repoIds ?? []));
    setSearch('');
    onClose();
  }

  const addedCount = [...selected].filter((id) => !currentIds.has(id)).length;
  const removedCount = [...currentIds].filter((id) => !selected.has(id)).length;

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      title={`Add repos to "${folderName}"`}
      className="max-w-lg"
    >
      <div className="flex flex-col gap-4">
        {/* Search */}
        <div className="relative">
          <Search
            size={14}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
          />
          <input
            type="text"
            className="input w-full pl-8 py-2 text-sm"
            placeholder="Filter repositories…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Repo checklist */}
        <div className="max-h-72 overflow-y-auto flex flex-col gap-1 -mx-1 px-1">
          {filtered.length === 0 && (
            <p className="text-sm text-[hsl(var(--muted-foreground))] text-center py-6">
              No repositories match your search.
            </p>
          )}
          {filtered.map((repo) => (
            <RepoCheckRow
              key={repo.id}
              repo={repo}
              checked={selected.has(repo.id)}
              onToggle={() => toggle(repo.id)}
            />
          ))}
        </div>

        {/* Summary */}
        <p className="text-xs text-[hsl(var(--muted-foreground))]">
          {selected.size} selected
          {addedCount > 0 && <span className="text-[hsl(var(--primary))]"> · +{addedCount} to add</span>}
          {removedCount > 0 && <span className="text-[hsl(var(--destructive))]"> · −{removedCount} to remove</span>}
        </p>

        <DialogFooter>
          <button onClick={handleClose} className="btn btn-secondary btn-sm">
            Cancel
          </button>
          <button onClick={handleConfirm} className="btn btn-primary btn-sm">
            Save
          </button>
        </DialogFooter>
      </div>
    </Dialog>
  );
}

function RepoCheckRow({
  repo,
  checked,
  onToggle,
}: {
  repo: GitHubRepo;
  checked: boolean;
  onToggle: () => void;
}) {
  return (
    <label
      className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-[hsl(var(--secondary))] cursor-pointer transition-colors group"
      onClick={onToggle}
    >
      <Checkbox checked={checked} onChange={onToggle} />
      <div className="flex-1 min-w-0">
        <span className="text-sm font-medium text-[hsl(var(--foreground))] truncate block">
          {repo.name}
        </span>
        {repo.description && (
          <span className="text-xs text-[hsl(var(--muted-foreground))] truncate block">
            {repo.description}
          </span>
        )}
      </div>
      {repo.language && (
        <Badge variant="outline" className="shrink-0 text-[10px]">
          {repo.language}
        </Badge>
      )}
    </label>
  );
}
