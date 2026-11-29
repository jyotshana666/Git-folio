import type { GitHubRepo } from '../store/use-github-store';

export interface FolderSection {
  folderName: string;
  repos: GitHubRepo[];
}

export const GIT_FOLIO_START = '<!-- GIT-FOLIO:START -->';
export const GIT_FOLIO_END = '<!-- GIT-FOLIO:END -->';

/** Escape markdown table cell content */
function escMd(s: string | null | undefined): string {
  return (s ?? '').replace(/\|/g, '\\|').replace(/\n/g, ' ').trim();
}

/** Generate the full GIT-FOLIO markdown block */
export function generateGitFolioSection(sections: FolderSection[]): string {
  if (sections.length === 0) return '';

  const folderBlocks = sections
    .filter((s) => s.repos.length > 0)
    .map((s) => {
      const rows = s.repos
        .map((r) => {
          const name = `[${escMd(r.name)}](${r.html_url})`;
          const desc = escMd(r.description) || '—';
          const stack = escMd(r.language) || '—';
          const links = `[GitHub](${r.html_url})`;
          return `| ${name} | ${desc} | ${stack} | ${links} |`;
        })
        .join('\n');

      return [
        `<details>`,
        ``,
        `<summary>📁 ${s.folderName} (${s.repos.length} repo${s.repos.length !== 1 ? 's' : ''})</summary>`,
        ``,
        `| Project | Description | Stack | Links |`,
        `|---------|-------------|-------|-------|`,
        rows,
        ``,
        `</details>`,
      ].join('\n');
    });

  if (folderBlocks.length === 0) return '';

  return [
    GIT_FOLIO_START,
    ``,
    `## 🗂️ My Projects`,
    ``,
    folderBlocks.join('\n\n'),
    ``,
    GIT_FOLIO_END,
  ].join('\n');
}

/** Returns true if the readme already has a GIT-FOLIO section */
export function hasGitFolioSection(readme: string): boolean {
  return readme.includes(GIT_FOLIO_START);
}

/**
 * Replace the existing GIT-FOLIO section in a readme with new content.
 * Assumes hasGitFolioSection() is true.
 */
export function replaceGitFolioSection(readme: string, newSection: string): string {
  const startIdx = readme.indexOf(GIT_FOLIO_START);
  const endIdx = readme.indexOf(GIT_FOLIO_END);
  if (startIdx === -1 || endIdx === -1) return readme + '\n\n' + newSection;
  return (
    readme.slice(0, startIdx) +
    newSection +
    readme.slice(endIdx + GIT_FOLIO_END.length)
  );
}

export type InsertPosition = 'after-intro' | 'after-stack' | 'end';

/**
 * Insert a new GIT-FOLIO section at the chosen position.
 * Heuristic detection: looks for common headings.
 */
export function insertGitFolioSection(
  readme: string,
  newSection: string,
  position: InsertPosition,
): string {
  if (position === 'end') {
    return readme.trimEnd() + '\n\n' + newSection + '\n';
  }

  const lines = readme.split('\n');
  const headingPatterns: Record<InsertPosition, RegExp[]> = {
    'after-intro': [/^##?\s*(about|introduction|hi|hello|welcome)/i],
    'after-stack': [/^##?\s*(tech|stack|skills|tools|languages)/i],
    'end': [],
  };

  const patterns = headingPatterns[position];
  let insertAfterLine = -1;

  for (let i = 0; i < lines.length; i++) {
    if (patterns.some((p) => p.test(lines[i]))) {
      // Find end of that section (next heading or EOF)
      let j = i + 1;
      while (j < lines.length && !/^##?\s/.test(lines[j])) j++;
      insertAfterLine = j - 1;
      break;
    }
  }

  if (insertAfterLine === -1) {
    // Pattern not found — fall back to end
    return readme.trimEnd() + '\n\n' + newSection + '\n';
  }

  const before = lines.slice(0, insertAfterLine + 1).join('\n');
  const after = lines.slice(insertAfterLine + 1).join('\n');
  return before + '\n\n' + newSection + '\n\n' + after.trimStart();
}
