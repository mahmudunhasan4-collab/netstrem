import { supabase } from './supabaseClient';

/**
 * Registers a push notification subscription for the user.
 */
export async function registerPushSubscription(userId: string, subscription: object): Promise<void> {
  const { error } = await supabase.from('push_subscriptions').upsert([
    { user_id: userId, subscription }
  ], { onConflict: 'user_id' });
  if (error) throw error;
}

/**
 * Sends a push notification to a user (server-side trigger required).
 */
export async function sendPushNotification(userId: string, payload: object): Promise<void> {
  // This is a placeholder; actual sending should be done via Supabase Edge Functions or server
  // Store notification in DB for user to fetch
  const { error } = await supabase.from('notifications').insert([
    { user_id: userId, payload, sent_at: new Date().toISOString() }
  ]);
  if (error) throw error;
}

/**
 * Fetches notifications for a user.
 */
export async function getNotifications(userId: string): Promise<any[]> {
  const { data, error } = await supabase.from('notifications').select('*').eq('user_id', userId).order('sent_at', { ascending: false });
  if (error) throw error;
  return data || [];
}
