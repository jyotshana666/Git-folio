'use client';

import { useState } from 'react';
import { FolderPlus } from 'lucide-react';
import { Dialog, DialogFooter } from '@/components/ui/dialog';
import { useGitHubStore } from '@/store/use-github-store';

interface CreateFolderModalProps {
  open: boolean;
  onClose: () => void;
  /** Called with the new folder id after creation */
  onCreated: (folderId: string) => void;
}

export function CreateFolderModal({ open, onClose, onCreated }: CreateFolderModalProps) {
  const { createFolder } = useGitHubStore();
  const [name, setName] = useState('');
  const [error, setError] = useState('');

  function handleConfirm() {
    const trimmed = name.trim();
    if (!trimmed) {
      setError('Folder name cannot be empty.');
      return;
    }
    const id = createFolder(trimmed);
    setName('');
    setError('');
    onClose();
    onCreated(id);
  }

  function handleClose() {
    setName('');
    setError('');
    onClose();
  }

  return (
    <Dialog open={open} onClose={handleClose} title="Create Folder">
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-3 text-[hsl(var(--muted-foreground))]">
          <FolderPlus size={20} className="text-[hsl(var(--primary))] shrink-0" />
          <p className="text-sm">Give your folder a name. You can add repos to it after creation.</p>
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="folder-name">
            Folder name
          </label>
          <input
            id="folder-name"
            autoFocus
            type="text"
            className={`input w-full ${error ? 'input-error' : ''}`}
            placeholder="e.g. Open Source, Side Projects…"
            value={name}
            onChange={(e) => { setName(e.target.value); setError(''); }}
            onKeyDown={(e) => { if (e.key === 'Enter') handleConfirm(); }}
            maxLength={60}
          />
          {error && <p className="input-error-text">{error}</p>}
        </div>

        <DialogFooter>
          <button onClick={handleClose} className="btn btn-secondary btn-sm">
            Cancel
          </button>
          <button onClick={handleConfirm} className="btn btn-primary btn-sm">
            Create Folder
          </button>
        </DialogFooter>
      </div>
    </Dialog>
  );
}
