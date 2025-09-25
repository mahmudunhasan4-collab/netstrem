import { getHistory } from './contentApi';
import { getAggregatedContent } from './contentApi';

/**
 * Simple recommendation engine: suggests unwatched content similar to user's history.
 */
export async function getRecommendedContent(userId: string): Promise<any[]> {
  const history = await getHistory(userId);
  const allContent = await getAggregatedContent(userId);
  const watchedIds = new Set(history.map(h => h.content_id));

  // Recommend content with similar titles/descriptions to watched items, but not yet watched
  const keywords = history.flatMap(h => [h.title, h.description]).filter(Boolean).map(s => s.toLowerCase());

  return allContent.filter(item => {
    if (watchedIds.has(item.id)) return false;
    const text = `${item.title || ''} ${item.description || ''}`.toLowerCase();
    return keywords.some(kw => text.includes(kw));
  });
}
