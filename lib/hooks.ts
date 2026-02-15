import useSWR from 'swr';

// Note: Error type extension is handled inline in the fetcher function

// Generic fetcher function
const fetcher = async (url: string) => {
  const res = await fetch(url);

  if (!res.ok) {
    const error = new Error('An error occurred while fetching the data.');
    const errorWithInfo = error as Error & { info?: unknown; status?: number };
    errorWithInfo.info = await res.json();
    errorWithInfo.status = res.status;
    throw error;
  }

  return res.json();
};

// Types for API responses
interface ApiResponse<T> {
  success: boolean;
  data: T;
  metadata: {
    source: string;
    timestamp: string;
    count?: number;
    [key: string]: unknown;
  };
  error?: string;
  details?: string;
}


interface NewsItem {
  id: number;
  title: string;
  summary: string;
  source: string;
  timestamp: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  sentimentScore: number;
  geography: string;
  sector: string;
  assetClass: string;
  tickers: string[];
  url: string;
  imageUrl?: string;
}

interface MoverEntry {
  ticker: string;
  company: string;
  priceChange: number;
  volume: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  geography: string;
  sector: string;
  assetClass: string;
  currentPrice?: number;
  changeAmount?: number;
  marketCap?: number;
}

// Market API types
interface MoverStock {
  ticker: string;
  name: string;
  changePercent: number;
  changeAmount: number;
  currentPrice: number;
  volume: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
  lastUpdated: string;
}

interface MoversLosersResponse {
  gainers: MoverStock[];
  losers: MoverStock[];
  timestamp: string;
  marketStatus: "open" | "closed" | "pre-market" | "after-hours";
}

interface CalendarEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  impact: 'High' | 'Medium' | 'Low';
  geography: string;
  sector: string;
  sentiment: 'Positive' | 'Neutral' | 'Negative';
  assetClass: string;
  relatedTickers: string[];
  description?: string;
}

interface ApiCalendarEvent {
  id: string;
  date: string;
  country: string;
  category: string;
  event: string;
  currency: string;
  impact: 'high' | 'medium' | 'low';
  actual: number | null;
  forecast: number | null;
  previous: number | null;
  revised: number | null;
  unit: string;
  source: string;
  sourceUrl: string;
  ticker: string;
  lastUpdate: string;
}

interface EventCalendarResponse {
  country: string;
  dateRange: {
    start: string;
    end: string;
  };
  totalEvents: number;
  highImpactCount: number;
  mediumImpactCount: number;
  lowImpactCount: number;
  upcomingEvents: ApiCalendarEvent[];
  allEvents: ApiCalendarEvent[];
  eventsByDay: { [key: string]: ApiCalendarEvent[] };
  timestamp: string;
}

interface SentimentHighlight {
  ticker: string;
  score: number;
  change: number;
  volume?: number;
  source: 'news' | 'social' | 'combined';
}


// Hook configurations
const SWR_CONFIG = {
  revalidateOnFocus: false,
  revalidateOnReconnect: true,
  refreshInterval: 60000, // Refresh every minute
  errorRetryCount: 3,
  errorRetryInterval: 5000, // Retry after 5 seconds
};

// News data hook
export function useNews(filters?: {
  pageSize?: number;
  category?: string;
  country?: string
}) {
  const params = new URLSearchParams();
  if (filters?.pageSize) params.set('pageSize', filters.pageSize.toString());
  if (filters?.category) params.set('category', filters.category);
  if (filters?.country) params.set('country', filters.country);

  const url = `/api/market/news-feed${params.toString() ? '?' + params.toString() : ''}`;

  interface NewsApiResponse {
    articles?: Array<{
      title?: string;
      description?: string;
      snippet?: string;
      source?: string;
      publishedAt?: string;
      relevanceScore?: number;
      entities?: Array<{ symbol?: string }>;
      url?: string;
      imageUrl?: string;
    }>;
    metadata?: ApiResponse<unknown>['metadata'];
    error?: string;
  }

  const { data, error, isLoading, mutate } = useSWR<NewsApiResponse>(
    url,
    fetcher,
    {
      ...SWR_CONFIG,
      refreshInterval: 300000, // News updates every 5 minutes
    }
  );

  // Transform the response to match NewsItem format
  const transformedNews: NewsItem[] = (data?.articles || []).map((article, index: number) => ({
    id: index + 1,
    title: article.title || 'Untitled',
    summary: article.description || article.snippet || '',
    source: article.source || 'Unknown',
    timestamp: new Date(article.publishedAt || Date.now()).toLocaleString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    }) + ' ago',
    sentiment: (typeof article.relevanceScore === 'number' ? article.relevanceScore : 0) > 0.5 ? 'Positive' : (typeof article.relevanceScore === 'number' ? article.relevanceScore : 0) < -0.5 ? 'Negative' : 'Neutral',
    sentimentScore: Math.round(((typeof article.relevanceScore === 'number' ? article.relevanceScore : 0) || 0) * 100),
    geography: 'Global',
    sector: 'Technology',
    assetClass: 'Equities',
    tickers: article.entities?.map((e) => e.symbol).filter((s): s is string => typeof s === 'string') || [],
    url: article.url || '#',
    imageUrl: article.imageUrl,
  }));

  return {
    news: transformedNews,
    metadata: data?.metadata,
    error: error || (data?.error ? data.error : null),
    isLoading,
    refresh: mutate,
  };
}

// Crypto movers hook - NOTE: Crypto data is now included in stock movers from Alpha Vantage
// This hook is kept for backward compatibility but returns empty data
export function useCrypto() {
  return {
    cryptoData: undefined,
    gainers: [],
    losers: [],
    metadata: { source: 'N/A', note: 'Crypto data now included in useStocks()' },
    error: null,
    isLoading: false,
    refresh: () => { },
  };
}

// Transform MoverStock to MoverEntry for display
function transformMoverStock(stock: MoverStock): MoverEntry {
  return {
    ticker: stock.ticker,
    company: stock.name,
    priceChange: stock.changePercent,
    volume: stock.volume > 1000000
      ? `${(stock.volume / 1000000).toFixed(1)}M`
      : stock.volume > 1000
        ? `${(stock.volume / 1000).toFixed(1)}K`
        : stock.volume.toString(),
    sentiment: stock.changePercent > 0 ? 'Positive' : stock.changePercent < 0 ? 'Negative' : 'Neutral',
    geography: 'North America',
    sector: 'Technology', // Could be determined from ticker
    assetClass: 'Equities',
    currentPrice: stock.currentPrice,
    changeAmount: stock.changeAmount,
    marketCap: undefined,
  };
}

// Stock movers hook (using market movers API)
export function useStocks(type?: 'gainers' | 'losers' | 'all') {
  const params = new URLSearchParams();
  if (type) params.set('type', type);

  const url = `/api/market/movers-losers${params.toString() ? '?' + params.toString() : ''}`;

  const { data, error, isLoading, mutate } = useSWR<MoversLosersResponse>(
    url,
    fetcher,
    {
      ...SWR_CONFIG,
      refreshInterval: 600000, // Stocks update every 10 minutes (due to Alpha Vantage limits)
      dedupingInterval: 300000, // Dedupe requests within 5 minutes
    }
  );

  // Transform MoverStock to MoverEntry format
  const transformedGainers = data?.gainers?.map(transformMoverStock) || [];
  const transformedLosers = data?.losers?.map(transformMoverStock) || [];

  return {
    stockData: { gainers: transformedGainers, losers: transformedLosers },
    gainers: transformedGainers,
    losers: transformedLosers,
    metadata: {
      source: 'Alpha Vantage',
      timestamp: data?.timestamp,
      marketStatus: data?.marketStatus,
    },
    error: error,
    isLoading,
    refresh: mutate,
  };
}

// Transform API calendar event to display format
function transformCalendarEvent(apiEvent: ApiCalendarEvent, index: number): CalendarEvent {
  // Parse date - API returns YYYY-MM-DD format
  const eventDate = new Date(apiEvent.date);
  const formattedDate = eventDate.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric'
  });

  // Capitalize impact level
  const capitalizedImpact = (apiEvent.impact.charAt(0).toUpperCase() + apiEvent.impact.slice(1)) as 'High' | 'Medium' | 'Low';

  return {
    id: index,
    title: apiEvent.event,
    date: formattedDate,
    time: 'TBD', // API doesn't provide specific time
    impact: capitalizedImpact,
    geography: apiEvent.country,
    sector: apiEvent.category || 'Macro',
    sentiment: 'Neutral',
    assetClass: apiEvent.ticker ? 'Equities' : 'FX',
    relatedTickers: apiEvent.ticker ? [apiEvent.ticker] : [],
    description: `${apiEvent.event} - Actual: ${apiEvent.actual !== null ? apiEvent.actual : 'N/A'} | Previous: ${apiEvent.previous !== null ? apiEvent.previous : 'N/A'} | Unit: ${apiEvent.unit}`,
  };
}

// Events calendar hook - using new market API
export function useEvents(filters?: {
  impact?: 'high' | 'medium' | 'low';
  geography?: string;
  sector?: string;
  limit?: number;
}) {
  const params = new URLSearchParams();
  if (filters?.geography) params.set('country', filters.geography);
  if (filters?.limit) params.set('limit', filters.limit.toString());

  const url = `/api/market/event-calendar${params.toString() ? '?' + params.toString() : ''}`;

  const { data, error, isLoading, mutate } = useSWR<EventCalendarResponse>(
    url,
    fetcher,
    {
      ...SWR_CONFIG,
      refreshInterval: 3600000, // Events update every hour
    }
  );

  // Transform API response to display format
  const transformedEvents = data?.upcomingEvents?.map((event, index) =>
    transformCalendarEvent(event, index)
  ) || [];

  return {
    events: transformedEvents,
    rawData: data,
    metadata: {
      source: data?.country || 'US',
      timestamp: data?.timestamp,
      totalEvents: data?.totalEvents || 0,
      highImpactCount: data?.highImpactCount || 0,
      mediumImpactCount: data?.mediumImpactCount || 0,
      lowImpactCount: data?.lowImpactCount || 0,
    },
    error: error,
    isLoading,
    refresh: mutate,
  };
}

// Sentiment data hook - using market sentiment-radar API
export function useSentiment(filters?: {
  timeframe?: '1h' | '24h' | '7d';
  source?: 'news' | 'social' | 'combined';
  entity?: string;
}) {
  const params = new URLSearchParams();
  if (filters?.entity) params.set('entity', filters.entity);
  if (filters?.timeframe) params.set('timeframe', filters.timeframe);
  if (filters?.source) params.set('source', filters.source);

  // Default to SPY (S&P 500 ETF) if no entity specified
  const entity = filters?.entity || 'SPY';
  const url = `/api/market/sentiment-radar${params.toString() ? '?' + params.toString() : ''}`;

  interface SentimentApiResponse {
    entity?: string;
    sentimentScore?: number;
    totalStories?: number;
    timestamp?: string;
    recentStories?: Array<{ sentiment?: number; relevance?: number }>;
  }

  const { data, error, isLoading, mutate } = useSWR<SentimentApiResponse>(
    url,
    fetcher,
    {
      ...SWR_CONFIG,
      refreshInterval: 300000, // Sentiment updates every 5 minutes
    }
  );

  // Transform API response to match expected format
  // Extract positive and negative stories and convert to highlight format
  const recentStories = data?.recentStories || [];
  const apiEntity = data?.entity || entity; // Use API entity if available, otherwise use params entity

  // Get top positive stories - include neutral if not enough positive
  let topPositive: SentimentHighlight[] = recentStories
    .filter((story) => (story.sentiment ?? 0) > 0)
    .sort((a, b) => (b.sentiment ?? 0) - (a.sentiment ?? 0))
    .slice(0, 5)
    .map((story) => ({
      ticker: apiEntity,
      score: Math.round((story.sentiment ?? 0) * 50 + 50), // Convert -1 to 1 scale to 0-100
      change: Math.round((story.relevance ?? 0) * 10) / 10, // Cap to 1 decimal place
      source: 'news' as const,
    }));

  // If we don't have enough positive, add some neutral stories
  if (topPositive.length < 3) {
    const neutralStories = recentStories
      .filter((story) => {
        const s = story.sentiment ?? 0;
        return s >= -0.05 && s <= 0.05;
      })
      .sort((a, b) => (b.relevance ?? 0) - (a.relevance ?? 0))
      .slice(0, 5 - topPositive.length)
      .map((story) => ({
        ticker: apiEntity,
        score: Math.round((story.sentiment ?? 0) * 50 + 50),
        change: Math.round((story.relevance ?? 0) * 10) / 10,
        source: 'news' as const,
      }));
    topPositive = [...topPositive, ...neutralStories];
  }

  // Get top negative stories - include neutral if not enough negative
  let topNegative: SentimentHighlight[] = recentStories
    .filter((story) => (story.sentiment ?? 0) < 0)
    .sort((a, b) => (a.sentiment ?? 0) - (b.sentiment ?? 0))
    .slice(0, 5)
    .map((story) => ({
      ticker: apiEntity,
      score: Math.round((story.sentiment ?? 0) * 50 + 50),
      change: Math.round((story.relevance ?? 0) * 10) / 10,
      source: 'news' as const,
    }));

  // If we don't have enough negative, add some neutral stories
  if (topNegative.length < 3) {
    const neutralStories = recentStories
      .filter((story) => {
        const s = story.sentiment ?? 0;
        return s >= -0.05 && s <= 0.05;
      })
      .sort((a, b) => (b.relevance ?? 0) - (a.relevance ?? 0))
      .slice(0, 5 - topNegative.length)
      .map((story) => ({
        ticker: apiEntity,
        score: Math.round((typeof story.sentiment === 'number' ? story.sentiment : 0) * 50 + 50),
        change: Math.round((typeof story.relevance === 'number' ? story.relevance : 0) * 10) / 10,
        source: 'news' as const,
      }));
    topNegative = [...topNegative, ...neutralStories];
  }

  // Generate 7-day trend data (mock since API doesn't provide historical data)
  const sentimentScore = data?.sentimentScore || 50;
  const trendData = Array.from({ length: 7 }, (_, i) => ({
    label: `Day ${i + 1}`,
    value: Math.max(0, Math.min(100, sentimentScore + (Math.random() - 0.5) * 15)),
  }));

  return {
    sentimentData: data,
    overallScore: data?.sentimentScore || 50,
    trend: trendData,
    topPositive,
    topNegative,
    metadata: {
      newsCount: data?.totalStories || 0,
      socialCount: 0,
      lastUpdated: data?.timestamp,
      sources: ['Alpha Vantage'],
    },
    error: error,
    isLoading,
    refresh: mutate,
  };
}

// Combined movers hook (merges crypto and stock data)
export function useAllMovers() {
  const crypto = useCrypto();
  const stocks = useStocks();

  const isLoading = crypto.isLoading || stocks.isLoading;
  const hasError = crypto.error || stocks.error;

  // Combine gainers and losers from both sources
  const allGainers = [...crypto.gainers, ...stocks.gainers];
  const allLosers = [...crypto.losers, ...stocks.losers];

  // Sort by price change
  const topGainers = allGainers
    .sort((a, b) => b.priceChange - a.priceChange)
    .slice(0, 10);

  const topLosers = allLosers
    .sort((a, b) => a.priceChange - b.priceChange)
    .slice(0, 10);

  return {
    gainers: topGainers,
    losers: topLosers,
    isLoading,
    error: hasError,
    refresh: () => {
      crypto.refresh();
      stocks.refresh();
    },
    metadata: {
      cryptoSource: crypto.metadata?.source,
      stockSource: stocks.metadata?.source,
      stockMarketStatus: stocks.metadata?.marketStatus,
      lastUpdated: new Date().toISOString(),
    }
  };
}

// Dashboard summary hook (fetches all data at once)
export function useDashboardData() {
  const news = useNews({ pageSize: 20 });
  const movers = useAllMovers();
  const events = useEvents({ limit: 10 });
  const sentiment = useSentiment({ timeframe: '24h' });

  const isLoading = news.isLoading || movers.isLoading || events.isLoading || sentiment.isLoading;
  const hasError = news.error || movers.error || events.error || sentiment.error;

  return {
    news,
    movers,
    events,
    sentiment,
    isLoading,
    hasError,
    refresh: () => {
      news.refresh();
      movers.refresh();
      events.refresh();
      sentiment.refresh();
    }
  };
}