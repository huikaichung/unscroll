import Parser from 'rss-parser';
import type { ContentItem, Source } from '@/types';

const parser = new Parser({
  customFields: {
    item: [
      ['media:content', 'media'],
      ['media:thumbnail', 'thumbnail'],
      ['enclosure', 'enclosure'],
    ],
  },
});

export interface ParsedFeed {
  source: Partial<Source>;
  items: Partial<ContentItem>[];
}

/**
 * Parse an RSS/Atom feed URL and return structured content
 */
export async function parseFeed(feedUrl: string): Promise<ParsedFeed> {
  const feed = await parser.parseURL(feedUrl);

  const source: Partial<Source> = {
    type: 'rss',
    name: feed.title || 'Unknown',
    url: feed.link || feedUrl,
    feedUrl,
    iconUrl: feed.image?.url,
  };

  const items: Partial<ContentItem>[] = (feed.items || []).map((item) => ({
    type: detectContentType(item),
    title: item.title || 'Untitled',
    url: item.link || '',
    author: item.creator || (item as unknown as Record<string, string>).author,
    summary: item.contentSnippet || item.content?.substring(0, 500),
    content: item.content,
    imageUrl: extractImage(item),
    duration: extractDuration(item),
    publishedAt: item.pubDate ? new Date(item.pubDate) : new Date(),
    fetchedAt: new Date(),
  }));

  return { source, items };
}

/**
 * Detect content type from RSS item
 */
function detectContentType(item: Parser.Item): 'article' | 'video' | 'podcast' {
  // Check for video
  const media = (item as Record<string, unknown>).media as Record<string, string> | undefined;
  if (media?.type?.startsWith('video/')) return 'video';
  
  // Check for audio/podcast
  const enclosure = (item as Record<string, unknown>).enclosure as Record<string, string> | undefined;
  if (enclosure?.type?.startsWith('audio/')) return 'podcast';
  
  // Check URL patterns
  if (item.link?.includes('youtube.com') || item.link?.includes('youtu.be')) return 'video';
  
  return 'article';
}

/**
 * Extract image URL from RSS item
 */
function extractImage(item: Parser.Item): string | undefined {
  const media = (item as Record<string, unknown>).media as Record<string, string> | undefined;
  const thumbnail = (item as Record<string, unknown>).thumbnail as Record<string, string> | undefined;
  
  return media?.url || thumbnail?.url || undefined;
}

/**
 * Extract duration from RSS item (for podcasts/videos)
 */
function extractDuration(item: Parser.Item): number | undefined {
  const duration = (item as Record<string, string>)['itunes:duration'];
  if (!duration) return undefined;
  
  // Parse HH:MM:SS or MM:SS or seconds
  const parts = duration.split(':').map(Number);
  if (parts.length === 3) {
    return parts[0] * 3600 + parts[1] * 60 + parts[2];
  } else if (parts.length === 2) {
    return parts[0] * 60 + parts[1];
  } else if (parts.length === 1) {
    return parts[0];
  }
  return undefined;
}

/**
 * Validate if a URL is a valid RSS feed
 */
export async function validateFeed(url: string): Promise<{ valid: boolean; title?: string; error?: string }> {
  try {
    const feed = await parser.parseURL(url);
    return { valid: true, title: feed.title };
  } catch (error) {
    return { valid: false, error: String(error) };
  }
}
