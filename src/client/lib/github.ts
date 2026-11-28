import { Octokit } from '@octokit/rest';
import type { GitHubRepo, GitHubUser } from '../store/use-github-store';

export function createOctokit(token: string) {
  return new Octokit({ auth: token });
}

/** Validate token + fetch authenticated user */
export async function fetchAuthUser(token: string): Promise<GitHubUser> {
  const octokit = createOctokit(token);
  const { data } = await octokit.rest.users.getAuthenticated();
  return {
    login: data.login,
    name: data.name ?? null,
    avatar_url: data.avatar_url,
    public_repos: data.public_repos,
    private_repos: data.total_private_repos ?? 0,
    bio: data.bio ?? null,
    html_url: data.html_url,
  };
}

/** Fetch ALL repos across all pages */
export async function fetchAllRepos(token: string): Promise<GitHubRepo[]> {
  const octokit = createOctokit(token);
  const repos: GitHubRepo[] = [];
  let page = 1;

  while (true) {
    const { data } = await octokit.rest.repos.listForAuthenticatedUser({
      per_page: 100,
      page,
      sort: 'updated',
      affiliation: 'owner,collaborator,organization_member',
    });

    if (data.length === 0) break;

    repos.push(
      ...data.map((r) => ({
        id: r.id,
        name: r.name,
        full_name: r.full_name,
        description: r.description ?? null,
        language: r.language ?? null,
        visibility: (r.visibility ?? 'public') as 'public' | 'private',
        stargazers_count: r.stargazers_count ?? 0,
        html_url: r.html_url,
        updated_at: r.updated_at ?? '',
        fork: r.fork,
      }))
    );

    if (data.length < 100) break;
    page++;
  }

  return repos;
}
