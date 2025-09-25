import { supabase } from './supabaseClient';
import axios from 'axios';

/**
 * Checks if a repository URL is reachable and valid (status monitoring).
 */
export async function checkRepositoryStatus(repoUrl: string): Promise<'active' | 'inactive'> {
  try {
    const response = await axios.head(repoUrl);
    return response.status === 200 ? 'active' : 'inactive';
  } catch {
    return 'inactive';
  }
}

/**
 * Caches repository metadata in Supabase Storage.
 */
export async function cacheRepositoryMetadata(repoId: string, metadata: object): Promise<void> {
  const filePath = `metadata/${repoId}.json`;
  const blob = new Blob([JSON.stringify(metadata)], { type: 'application/json' });
  await supabase.storage.from('repository-cache').upload(filePath, blob, { upsert: true });
}

/**
 * Retrieves cached repository metadata from Supabase Storage.
 */
export async function getCachedRepositoryMetadata(repoId: string): Promise<object | null> {
  const filePath = `metadata/${repoId}.json`;
  const { data, error } = await supabase.storage.from('repository-cache').download(filePath);
  if (error || !data) return null;
  const text = await data.text();
  return JSON.parse(text);
}
