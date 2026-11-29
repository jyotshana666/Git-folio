import { createOctokit } from './github';

export interface ReadmeFile {
  content: string;   // decoded UTF-8
  sha: string;
  html_url: string;
}

/**
 * Fetch the profile README for `username/username`.
 * Returns null if the repo or file doesn't exist.
 */
export async function fetchProfileReadme(
  token: string,
  login: string,
): Promise<ReadmeFile | null> {
  const octokit = createOctokit(token);
  try {
    const { data } = await octokit.rest.repos.getContent({
      owner: login,
      repo: login,
      path: 'README.md',
    });

    // getContent can return array for dirs — narrow to file
    if (Array.isArray(data) || data.type !== 'file') return null;

    const content = typeof data.content === 'string'
      ? atob(data.content.replace(/\n/g, ''))
      : '';

    return { content, sha: data.sha, html_url: data.html_url ?? '' };
  } catch {
    return null;
  }
}

/**
 * Publish (PUT) the profile README.
 * Pass `sha` from a prior fetch to update; omit for first-time create.
 */
export async function publishProfileReadme(
  token: string,
  login: string,
  newContent: string,
  sha: string,
  commitMessage = 'chore: update projects section via Git-Folio',
): Promise<string> {
  const octokit = createOctokit(token);
  const encoded = btoa(unescape(encodeURIComponent(newContent)));

  const { data } = await octokit.rest.repos.createOrUpdateFileContents({
    owner: login,
    repo: login,
    path: 'README.md',
    message: commitMessage,
    content: encoded,
    sha,
  });

  return data.content?.html_url ?? `https://github.com/${login}/${login}`;
}
