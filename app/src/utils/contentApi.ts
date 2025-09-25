import { supabase } from './supabaseClient';
import { getCachedRepositoryMetadata } from './repositoryStatus';

export async function getAggregatedContent(userId: string): Promise<any[]> {
  // Get all repositories for user
  const { data: repos, error } = await supabase.from('repositories').select('id').eq('user_id', userId);
  if (error || !repos) return [];
  let allContent: any[] = [];
  for (const repo of repos) {
    const metadata = await getCachedRepositoryMetadata(repo.id);
    if (metadata && (metadata as any).content) {
      allContent = allContent.concat((metadata as any).content);
    }
  }
  return allContent;
}

export async function addFavorite(userId: string, contentId: string, repositoryId: string): Promise<void> {
  const { error } = await supabase.from('favorites').insert({ user_id: userId, content_id: contentId, repository_id: repositoryId });
  if (error) throw error;
}

export async function removeFavorite(userId: string, contentId: string): Promise<void> {
  const { error } = await supabase.from('favorites').delete().eq('user_id', userId).eq('content_id', contentId);
  if (error) throw error;
}

export async function getFavorites(userId: string): Promise<any[]> {
  const { data, error } = await supabase.from('favorites').select('*').eq('user_id', userId);
  if (error) throw error;
  return data || [];
}

export async function addHistory(userId: string, contentId: string, repositoryId: string, progress: number): Promise<void> {
  const { error } = await supabase.from('history').upsert([
    { user_id: userId, content_id: contentId, repository_id: repositoryId, progress, last_watched_at: new Date().toISOString() }
  ], { onConflict: 'user_id,content_id' });
  if (error) throw error;
}

export async function getHistory(userId: string): Promise<any[]> {
  const { data, error } = await supabase.from('history').select('*').eq('user_id', userId);
  if (error) throw error;
  return data || [];
}

export async function searchContent(userId: string, query: string): Promise<any[]> {
  const allContent = await getAggregatedContent(userId);
  return allContent.filter(item =>
    item.title?.toLowerCase().includes(query.toLowerCase()) ||
    item.description?.toLowerCase().includes(query.toLowerCase())
  );
}
