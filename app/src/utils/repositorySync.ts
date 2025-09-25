import { parseXmlRepository } from './repositoryParser';
import { cacheRepositoryMetadata } from './repositoryStatus';
import { supabase } from './supabaseClient';

/**
 * Syncs repository content and updates metadata cache.
 * Fetches, parses, and stores latest content for a repository.
 */
export async function syncRepository(repoId: string, repoUrl: string): Promise<void> {
  // Parse repository content
  const content = await parseXmlRepository(repoUrl);
  // Cache metadata
  await cacheRepositoryMetadata(repoId, { content, lastSynced: new Date().toISOString() });
  // Optionally update repository status in DB
  await supabase.from('repositories').update({ metadata: { content, lastSynced: new Date().toISOString() } }).eq('id', repoId);
}

/**
 * Triggers sync for all repositories (e.g., on schedule or user action)
 */
export async function syncAllRepositories(userId: string): Promise<void> {
  const { data: repos, error } = await supabase.from('repositories').select('id, url').eq('user_id', userId);
  if (error || !repos) return;
  for (const repo of repos) {
    await syncRepository(repo.id, repo.url);
  }
}
