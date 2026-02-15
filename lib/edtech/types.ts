export interface TraderProfile {
  id: string;
  name: string;
  knownFor: string;
  imageUrl: string;
  era: string;
  philosophy: string;
  bio: string;
}

export interface BlogPost {
  title: string;
  content: string; // Markdown
  sources: Array<{ title: string; uri: string }>;
  tags: string[];
}

export enum AppRoute {
  HOME = 'HOME',
  BLOG_GENERATOR = 'BLOG_GENERATOR',
  KNOWLEDGE_LIBRARY = 'KNOWLEDGE_LIBRARY',
  VIDEO_VAULT = 'VIDEO_VAULT',
  LIVE_MENTOR = 'LIVE_MENTOR',
}

export interface VideoItem {
  id: string;
  title: string;
  description: string;
  url: string; // Embed URL or generated video URI
  thumbnail: string;
  category: 'Educational' | 'Motivational' | 'AI Generated';
}

export interface GroundingChunk {
  web?: {
    uri: string;
    title: string;
  };
}

export interface SearchResult {
  title: string;
  url: string;
}
