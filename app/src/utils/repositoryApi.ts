import { supabase } from './supabaseClient';
import type { Repository } from '../types/db';

export async function getRepositories(userId: string): Promise<Repository[]> {
  const { data, error } = await supabase
    .from('repositories')
    .select('*')
    .eq('user_id', userId);
  if (error) throw error;
  return data || [];
}

export async function addRepository(userId: string, url: string, name: string): Promise<Repository> {
  const { data, error } = await supabase
    .from('repositories')
    .insert([{ user_id: userId, url, name, status: 'active' }])
    .select()
    .single();
  if (error) throw error;
  return data;
}

export async function removeRepository(repoId: string): Promise<void> {
  const { error } = await supabase
    .from('repositories')
    .delete()
    .eq('id', repoId);
  if (error) throw error;
}

export async function updateRepositoryStatus(repoId: string, status: 'active' | 'inactive'): Promise<void> {
  const { error } = await supabase
    .from('repositories')
    .update({ status })
    .eq('id', repoId);
  if (error) throw error;
}
