import axios from 'axios';

export interface ParsedContent {
  id: string;
  title: string;
  url: string;
  description?: string;
  thumbnail?: string;
  [key: string]: any;
}

/**
 * Parses an XML repository URL and extracts content metadata.
 * Supports generic video content XML formats.
 */
export async function parseXmlRepository(repoUrl: string): Promise<ParsedContent[]> {
  const response = await axios.get(repoUrl);
  const xml = response.data;
  const parser = new DOMParser();
  const doc = parser.parseFromString(xml, 'application/xml');

  // Example: <item> nodes for content
  const items = Array.from(doc.getElementsByTagName('item'));
  return items.map(item => ({
    id: item.getElementsByTagName('id')[0]?.textContent || '',
    title: item.getElementsByTagName('title')[0]?.textContent || '',
    url: item.getElementsByTagName('url')[0]?.textContent || '',
    description: item.getElementsByTagName('description')[0]?.textContent || '',
    thumbnail: item.getElementsByTagName('thumbnail')[0]?.textContent || '',
  }));
}

/**
 * Validates if the XML repository is accessible and contains valid content items.
 */
export async function validateXmlRepository(repoUrl: string): Promise<boolean> {
  try {
    const contents = await parseXmlRepository(repoUrl);
    return contents.length > 0;
  } catch {
    return false;
  }
}
