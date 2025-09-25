import { supabase } from './supabaseClient';

/**
 * Logs a user event for analytics (e.g., play, pause, search, error).
 */
export async function logEvent(userId: string, event: string, details?: object): Promise<void> {
  await supabase.from('analytics').insert([
    { user_id: userId, event, details, timestamp: new Date().toISOString() }
  ]);
}

/**
 * Fetches analytics events for a user (for dashboard or monitoring).
 */
export async function getUserAnalytics(userId: string): Promise<any[]> {
  const { data, error } = await supabase.from('analytics').select('*').eq('user_id', userId).order('timestamp', { ascending: false });
  if (error) throw error;
  return data || [];
}

/**
 * Fetches global analytics (admin/monitoring).
 */
export async function getGlobalAnalytics(): Promise<any[]> {
  const { data, error } = await supabase.from('analytics').select('*').order('timestamp', { ascending: false });
  if (error) throw error;
  return data || [];
}
