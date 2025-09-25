import { getAggregatedContent } from './contentApi';

/**
 * Categorizes content by tags or inferred categories from title/description.
 */
export async function categorizeContent(userId: string): Promise<Record<string, any[]>> {
  const allContent = await getAggregatedContent(userId);
  const categories: Record<string, any[]> = {};
  allContent.forEach(item => {
    // Use explicit tags if available, else infer from title/description
    const tags = item.tags || inferTags(item.title, item.description);
    tags.forEach((tag: string) => {
      if (!categories[tag]) categories[tag] = [];
      categories[tag].push(item);
    });
  });
  return categories;
}

function inferTags(title?: string, description?: string): string[] {
  const text = `${title || ''} ${description || ''}`.toLowerCase();
  const tagList = ['action', 'drama', 'comedy', 'sports', 'news', 'kids', 'music', 'documentary', 'anime', 'movie', 'series'];
  return tagList.filter(tag => text.includes(tag));
}

/**
 * Returns trending content based on most watched (history) in the last 7 days.
 */
export async function getTrendingContent(userId: string): Promise<any[]> {
  // This is a simple local trending algorithm; for global, aggregate across all users
  const allContent = await getAggregatedContent(userId);
  // Simulate trending by random sort for demo; replace with real history aggregation
  return allContent.sort(() => Math.random() - 0.5).slice(0, 10);
}
