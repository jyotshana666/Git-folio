'use client';

import { useMemo } from 'react';
import { cn } from '@/lib/utils';

interface MarkdownPreviewProps {
  markdown: string;
  className?: string;
}

/**
 * Lightweight markdown renderer — no external dependencies.
 * Handles: headings, tables, bold/italic/code-span, links,
 * HTML comments, <details>/<summary>, horizontal rules, paragraphs.
 */
export function MarkdownPreview({ markdown, className }: MarkdownPreviewProps) {
  const html = useMemo(() => renderMarkdown(markdown), [markdown]);

  return (
    <div
      className={cn('md-preview', className)}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

// ── Renderer ──────────────────────────────────────────────────────────────────

function esc(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function renderInline(text: string): string {
  return text
    // code span
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    // bold+italic
    .replace(/\*\*\*(.+?)\*\*\*/g, '<strong><em>$1</em></strong>')
    // bold
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    // italic
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    // link [text](url)
    .replace(
      /\[([^\]]+)\]\(([^)]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    // escaped pipe
    .replace(/\\\|/g, '|');
}

function renderTable(lines: string[]): string {
  const rows = lines
    .filter((l) => !/^\s*\|?[-:| ]+\|?\s*$/.test(l)) // drop separator row
    .map((l) => {
      const cells = l.replace(/^\|/, '').replace(/\|$/, '').split('|');
      return cells.map((c) => renderInline(c.trim()));
    });

  if (rows.length === 0) return '';

  const [header, ...body] = rows;
  const thCells = header.map((c) => `<th>${c}</th>`).join('');
  const bodyRows = body
    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`)
    .join('');

  return `<table><thead><tr>${thCells}</tr></thead><tbody>${bodyRows}</tbody></table>`;
}

function renderMarkdown(md: string): string {
  const rawLines = md.split('\n');
  const out: string[] = [];
  let i = 0;

  while (i < rawLines.length) {
    const line = rawLines[i];

    // HTML comment → strip (hide GIT-FOLIO markers)
    if (/^<!--.*-->$/.test(line.trim())) { i++; continue; }

    // Pass-through raw HTML tags (<details>, </details>, <summary>, </summary>)
    if (/^<\/?details>/.test(line.trim()) || /^<\/?summary>/.test(line.trim()) || /^<summary>.*<\/summary>$/.test(line.trim())) {
      // Render inline markup inside <summary>
      const rendered = line.replace(/<summary>(.*?)<\/summary>/, (_, inner) =>
        `<summary>${renderInline(inner)}</summary>`,
      );
      out.push(rendered);
      i++;
      continue;
    }

    // Horizontal rule
    if (/^---+$/.test(line.trim())) { out.push('<hr>'); i++; continue; }

    // Heading
    const hMatch = line.match(/^(#{1,6})\s+(.+)/);
    if (hMatch) {
      const level = hMatch[1].length;
      out.push(`<h${level}>${renderInline(hMatch[2])}</h${level}>`);
      i++;
      continue;
    }

    // Table — collect consecutive pipe rows
    if (/^\|/.test(line)) {
      const tableLines: string[] = [];
      while (i < rawLines.length && /^\|/.test(rawLines[i])) {
        tableLines.push(rawLines[i]);
        i++;
      }
      out.push(renderTable(tableLines));
      continue;
    }

    // Empty line
    if (line.trim() === '') { out.push(''); i++; continue; }

    // Paragraph
    out.push(`<p>${renderInline(esc(line))}</p>`);
    i++;
  }

  return out.join('\n');
}
