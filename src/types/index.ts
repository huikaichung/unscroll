// Core types for Unscroll

export type ContentType = 'article' | 'video' | 'podcast' | 'newsletter';

export interface Source {
  id: string;
  type: 'rss' | 'newsletter' | 'youtube' | 'podcast';
  name: string;
  url: string;
  feedUrl?: string;
  iconUrl?: string;
  createdAt: Date;
  lastFetchedAt?: Date;
}

export interface ContentItem {
  id: string;
  sourceId: string;
  type: ContentType;
  title: string;
  url: string;
  author?: string;
  summary?: string;
  content?: string;
  imageUrl?: string;
  duration?: number; // for video/podcast, in seconds
  publishedAt: Date;
  fetchedAt: Date;
}

export interface UserSource {
  id: string;
  userId: string;
  sourceId: string;
  addedAt: Date;
  // User preferences for this source
  priority: 'high' | 'normal' | 'low';
  muted: boolean;
}

export interface ReadingState {
  id: string;
  userId: string;
  contentId: string;
  state: 'unread' | 'read' | 'saved';
  readAt?: Date;
  savedAt?: Date;
}

export interface DailyDigest {
  id: string;
  userId: string;
  date: string; // YYYY-MM-DD
  items: ContentItem[];
  generatedAt: Date;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  createdAt: Date;
  // Preferences
  digestTime: string; // HH:MM format, when to generate digest
  maxDigestItems: number; // Max items per digest
  timezone: string;
}
