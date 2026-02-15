'use client';

import React, { useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  Filter,
  LineChart,
  Newspaper,
  RefreshCw,
  AlertCircle,
  TrendingUp,
  TrendingDown,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Globe,
  Zap,
  Activity,
} from 'lucide-react';
import { useDashboardData } from '@/lib/hooks';
import { motion, AnimatePresence } from 'framer-motion';

type NewsItem = {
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
};

type MoverEntry = {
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
};

type CalendarEvent = {
  id: number;
  title: string;
  date: string;
  time: string;
  impact: 'High' | 'Medium' | 'Low';
  geography: string;
  sector: string;
  sentiment: string;
  assetClass: string;
  relatedTickers: string[];
};

const GEOGRAPHY_OPTIONS = ['Global', 'North America', 'Europe', 'Asia Pacific'];
const SECTOR_OPTIONS = ['All', 'Technology', 'Energy', 'Financials', 'Macro', 'Consumer'];
const SENTIMENT_OPTIONS = ['All', 'Positive', 'Neutral', 'Negative'];
const ASSET_CLASS_OPTIONS = ['All', 'Equities', 'Commodities', 'FX', 'Crypto'];

// --- Components ---

const LoadingSpinner = () => (
  <div className="flex items-center justify-center p-12">
    <div className="relative">
      <div className="h-12 w-12 rounded-full border-2 border-purple-500/20 border-t-purple-500 animate-spin"></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="h-6 w-6 rounded-full bg-purple-500/20 animate-pulse"></div>
      </div>
    </div>
  </div>
);

const ErrorMessage = ({ error, onRetry }: { error: string; onRetry: () => void }) => (
  <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-6 text-center">
    <AlertCircle className="h-8 w-8 text-red-400 mx-auto mb-3" />
    <p className="text-red-200 font-medium mb-1">Unable to load data</p>
    <p className="text-sm text-red-300/70 mb-4">{error}</p>
    <button
      onClick={onRetry}
      className="inline-flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-sm font-medium text-red-300 hover:bg-red-500/20 transition-colors"
    >
      <RefreshCw className="h-4 w-4" />
      Try Again
    </button>
  </div>
);

// --- Types ---

type FilterState = {
  geography: string;
  sector: string;
  sentiment: string;
  assetClass: string;
};

type SentimentHighlight = {
  ticker: string;
  score: number;
  change: number;
};

type SentimentType = 'Positive' | 'Neutral' | 'Negative';


// --- Constants ---

const KPI_cards = (
  filteredNews: NewsItem[],
  filteredEvents: CalendarEvent[],
  filteredGainers: MoverEntry[],
  filteredLosers: MoverEntry[],
  overallSentiment: number,
  eventMetadata?: { highImpactCount?: number; totalEvents?: number },
): Array<{
  label: string;
  value: string;
  delta: number;
  icon: React.ComponentType<{ className?: string }>;
  color: 'purple' | 'blue' | 'amber' | 'green' | 'red';
  trend: 'up' | 'down';
}> => [
    {
      label: 'Market Sentiment',
      value: `${overallSentiment.toFixed(0)}%`,
      delta: overallSentiment - 55,
      icon: Activity,
      color: 'purple',
      trend: (overallSentiment >= 55 ? 'up' : 'down') as 'up' | 'down',
    },
    {
      label: 'Active Signals',
      value: filteredNews.length.toString(),
      delta: filteredNews.length - 4,
      icon: Zap,
      color: 'blue',
      trend: (filteredNews.length >= 4 ? 'up' : 'down') as 'up' | 'down',
    },
    {
      label: 'Key Events',
      value: (eventMetadata?.highImpactCount || filteredEvents.filter((event) => event.impact === 'High').length).toString(),
      delta: (eventMetadata?.totalEvents || filteredEvents.length) - 3,
      icon: CalendarDays,
      color: 'amber',
      trend: ((eventMetadata?.totalEvents || filteredEvents.length) >= 3 ? 'up' : 'down') as 'up' | 'down',
    },
    {
      label: 'Market Bias',
      value: `${(filteredGainers.length - filteredLosers.length) >= 0 ? 'Bullish' : 'Bearish'}`,
      delta: filteredGainers.length - filteredLosers.length,
      icon: Globe,
      color: (filteredGainers.length - filteredLosers.length) >= 0 ? 'green' : 'red',
      trend: ((filteredGainers.length - filteredLosers.length) >= 0 ? 'up' : 'down') as 'up' | 'down',
    },
  ];

const sentimentBadgeStyles: Record<SentimentType, string> = {
  Positive: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-[0_0_10px_rgba(16,185,129,0.1)]',
  Neutral: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
  Negative: 'bg-rose-500/10 text-rose-400 border-rose-500/20 shadow-[0_0_10px_rgba(244,63,94,0.1)]',
};

// --- Helper Functions ---

function matchesFilters<T extends { geography: string; sector: string; sentiment: string; assetClass: string }>(
  item: T,
  filters: FilterState,
) {
  const geographyMatch = filters.geography === 'Global' || item.geography === filters.geography || item.geography === 'Global';
  const sectorMatch = filters.sector === 'All' || item.sector === filters.sector;
  const sentimentMatch = filters.sentiment === 'All' || item.sentiment === filters.sentiment;
  const assetClassMatch = filters.assetClass === 'All' || item.assetClass === filters.assetClass;

  return geographyMatch && sectorMatch && sentimentMatch && assetClassMatch;
}

// --- Sub-components ---

const SentimentTrendSparkline: React.FC<{ data: { label: string; value: number }[] }> = ({ data }) => {
  const points = data
    .map((point, index) => {
      const x = (index / (data.length - 1)) * 100;
      const y = 100 - point.value;
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <div className="relative h-24 w-full overflow-hidden rounded-lg bg-purple-500/5 border border-purple-500/10 p-2">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="sparkline" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`M0,100 ${points.replace(/ /g, ' L')} L100,100 Z`} fill="url(#sparkline)" />
        <polyline fill="none" stroke="#a855f7" strokeWidth="2" points={points} vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
};

const SentimentHighlightsList: React.FC<{
  title: string;
  data: SentimentHighlight[];
  positive?: boolean;
}> = ({ title, data, positive = true }) => {
  return (
    <div>
      <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</p>
      <div className="space-y-2">
        {data.map((item, idx) => (
          <div
            key={`${item.ticker}-${idx}`}
            className="group flex items-center justify-between rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 hover:bg-white/[0.05] hover:border-white/10 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className={`flex h-8 w-8 items-center justify-center rounded-full ${positive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
                <span className="text-xs font-bold">{item.ticker.substring(0, 2)}</span>
              </div>
              <div>
                <p className="font-semibold text-white text-sm">{item.ticker}</p>
                <p className="text-xs text-slate-400">Score: {item.score}</p>
              </div>
            </div>
            <div className={`flex flex-col items-end gap-0.5 text-xs ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>
              <div className="flex items-center gap-1 bg-black/20 px-1.5 py-0.5 rounded">
                {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                <span className="font-mono font-medium">{Math.abs(item.change).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const KPICard: React.FC<{
  label: string;
  value: string;
  delta: number;
  icon: React.ComponentType<{ className?: string }>;
  color: 'purple' | 'blue' | 'amber' | 'green' | 'red';
  trend: 'up' | 'down';
}> = ({ label, value, delta, icon: Icon, color, trend }) => {

  const colorStyles = {
    purple: 'from-purple-500/20 to-purple-600/5 border-purple-500/20 text-purple-400',
    blue: 'from-blue-500/20 to-blue-600/5 border-blue-500/20 text-blue-400',
    amber: 'from-amber-500/20 to-amber-600/5 border-amber-500/20 text-amber-400',
    green: 'from-emerald-500/20 to-emerald-600/5 border-emerald-500/20 text-emerald-400',
    red: 'from-rose-500/20 to-rose-600/5 border-rose-500/20 text-rose-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`relative overflow-hidden rounded-2xl border bg-gradient-to-br backdrop-blur-sm p-6 ${colorStyles[color]}`}
    >
      <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/5 blur-2xl" />

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className={`rounded-xl bg-white/5 p-2.5 ring-1 ring-white/10`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className={`flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium bg-black/20 ${trend === 'up' ? 'text-emerald-400' : 'text-rose-400'}`}>
            {trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
            <span>{Math.abs(delta).toFixed(1)}%</span>
          </div>
        </div>

        <div>
          <p className="text-sm font-medium text-gray-400 mb-1">{label}</p>
          <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Component ---

export default function DashboardContent() {
  const [filters, setFilters] = useState<FilterState>({
    geography: 'Global',
    sector: 'All',
    sentiment: 'All',
    assetClass: 'All',
  });
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { news, movers, events, sentiment, isLoading, hasError, refresh } = useDashboardData();

  // --- Data Transformation & Filtering Logic (Same as before) ---
  const transformedGainers = useMemo(() => {
    return (movers.gainers || []).map((gainer) => ({
      ...gainer,
      ticker: String(gainer.ticker || ''),
      geography: gainer.geography || 'Global',
      sector: gainer.sector || 'All',
      sentiment: gainer.sentiment || 'Neutral',
      assetClass: gainer.assetClass || 'Equities',
      company: String(gainer.company || gainer.ticker || ''),
      priceChange: typeof gainer.priceChange === 'number' ? gainer.priceChange : 0,
      volume: String(gainer.volume || ''),
    }));
  }, [movers.gainers]);

  const transformedLosers = useMemo(() => {
    return (movers.losers || []).map((loser) => ({
      ...loser,
      ticker: String(loser.ticker || ''),
      geography: loser.geography || 'Global',
      sector: loser.sector || 'All',
      sentiment: loser.sentiment || 'Neutral',
      assetClass: loser.assetClass || 'Equities',
      company: String(loser.company || loser.ticker || ''),
      priceChange: typeof loser.priceChange === 'number' ? loser.priceChange : 0,
      volume: String(loser.volume || ''),
    }));
  }, [movers.losers]);

  const transformedEvents = useMemo(() => {
    return (events.events || []).map((event) => {
      const rawImpact = event.impact || 'High';
      const normalizedImpact = rawImpact.charAt(0).toUpperCase() + rawImpact.slice(1).toLowerCase();
      const validImpact: 'High' | 'Medium' | 'Low' =
        normalizedImpact === 'Medium' || normalizedImpact === 'Low' ? normalizedImpact : 'High';

      return {
        ...event,
        geography: event.geography || 'Global',
        sector: event.sector || 'Macro',
        sentiment: event.sentiment || 'Neutral',
        assetClass: event.assetClass || 'Equities',
        relatedTickers: event.relatedTickers || [],
        impact: validImpact,
      };
    });
  }, [events.events]);

  const filteredNews = useMemo(
    () => (news.news || []).filter((item) => matchesFilters(item, filters)),
    [news.news, filters],
  );

  const filteredGainers = useMemo(
    () => transformedGainers.filter((item) => matchesFilters(item, filters)),
    [transformedGainers, filters],
  );

  const filteredLosers = useMemo(
    () => transformedLosers.filter((item) => matchesFilters(item, filters)),
    [transformedLosers, filters],
  );

  const filteredEvents = useMemo(
    () => {
      return transformedEvents.filter((item) => {
        const geographyMatch = filters.geography === 'Global' || item.geography === filters.geography || item.geography === 'Global' || item.geography === 'US';
        return geographyMatch;
      });
    },
    [transformedEvents, filters],
  );

  const overallSentiment = useMemo(() => {
    if (sentiment.overallScore && sentiment.overallScore > 0) {
      return sentiment.overallScore;
    }
    if (filteredNews.length === 0) {
      return 55;
    }
    const total = filteredNews.reduce((sum: number, item) => sum + (item.sentimentScore || 50), 0);
    return total / filteredNews.length;
  }, [filteredNews, sentiment.overallScore]);

  const gaugePercent = Math.max(0, Math.min(100, overallSentiment));

  const kpiCards = KPI_cards(filteredNews, filteredEvents, filteredGainers, filteredLosers, overallSentiment, events.metadata);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="min-h-screen flex items-center justify-center p-8">
        <ErrorMessage error="Failed to load dashboard data" onRetry={refresh} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header with Filters Toggle */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Market Intelligence</h1>
          <p className="text-gray-400">Real-time insights powered by AI</p>
        </div>
        <button
          onClick={() => setFiltersOpen(!filtersOpen)}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
        >
          <Filter className="h-4 w-4" />
          <span>Filters</span>
          {filtersOpen ? <ChevronUp className="h-4 w-4 ml-1" /> : <ChevronDown className="h-4 w-4 ml-1" />}
        </button>
      </div>

      {/* Filters Panel */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="rounded-xl border border-white/10 bg-white/5 p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 backdrop-blur-md">
              <FilterSelect
                label="Geography"
                value={filters.geography}
                onChange={(value) => setFilters({ ...filters, geography: value })}
                options={GEOGRAPHY_OPTIONS}
              />
              <FilterSelect
                label="Sector"
                value={filters.sector}
                onChange={(value) => setFilters({ ...filters, sector: value })}
                options={SECTOR_OPTIONS}
              />
              <FilterSelect
                label="Sentiment"
                value={filters.sentiment}
                onChange={(value) => setFilters({ ...filters, sentiment: value })}
                options={SENTIMENT_OPTIONS}
              />
              <FilterSelect
                label="Asset Class"
                value={filters.assetClass}
                onChange={(value) => setFilters({ ...filters, assetClass: value })}
                options={ASSET_CLASS_OPTIONS}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {kpiCards.map((kpi) => (
          <KPICard key={kpi.label} {...kpi} />
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Left Column (News & Movers) */}
        <div className="lg:col-span-2 space-y-8">

          {/* News Feed */}
          <section className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
                  <Newspaper className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-white">Live Intelligence</h2>
              </div>
              <button onClick={() => news.refresh()} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {news.isLoading ? (
                <LoadingSpinner />
              ) : news.error ? (
                <ErrorMessage error="Failed to load news" onRetry={() => news.refresh()} />
              ) : filteredNews.length === 0 ? (
                <div className="text-center py-12 text-gray-500">No news matches your filters</div>
              ) : (
                <div className="space-y-4">
                  {filteredNews.slice(0, 5).map((item, index: number) => (
                    <motion.article
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group relative rounded-xl border border-white/5 bg-white/[0.02] p-5 hover:bg-white/[0.05] hover:border-white/10 transition-all"
                    >
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2 text-xs text-gray-400">
                          <span className="font-semibold text-purple-400 uppercase tracking-wider">{item.source}</span>
                          <span>•</span>
                          <span>{item.timestamp}</span>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${sentimentBadgeStyles[item.sentiment as SentimentType]}`}>
                          {item.sentiment}
                        </span>
                      </div>

                      <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                        {item.summary}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {[item.geography, item.sector, item.assetClass].map((tag, i) => (
                          <span key={i} className="px-2 py-1 rounded-md bg-white/5 text-xs text-gray-300 border border-white/5">
                            {tag}
                          </span>
                        ))}
                        {(item.tickers || []).slice(0, 3).map((ticker: string) => (
                          <span key={ticker} className="px-2 py-1 rounded-md bg-purple-500/10 text-xs text-purple-300 border border-purple-500/20">
                            {ticker}
                          </span>
                        ))}
                      </div>
                    </motion.article>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Market Movers */}
          <section className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-green-500/10 text-green-400">
                  <LineChart className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-white">Market Movers</h2>
              </div>
              <button onClick={() => movers.refresh()} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>
            <div className="p-6">
              {movers.isLoading ? (
                <LoadingSpinner />
              ) : movers.error ? (
                <ErrorMessage error="Failed to load movers" onRetry={() => movers.refresh()} />
              ) : (
                <MoversTabs gainers={filteredGainers} losers={filteredLosers} />
              )}
            </div>
          </section>
        </div>

        {/* Right Column (Sentiment & Events) */}
        <div className="space-y-8">

          {/* Sentiment Radar */}
          <section className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
                  <Sparkles className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-white">Sentiment Radar</h2>
              </div>
              <button onClick={() => sentiment.refresh()} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 space-y-8">
              {/* Gauge */}
              <div className="flex items-center justify-between bg-white/5 rounded-xl p-4 border border-white/5">
                <div>
                  <p className="text-sm font-medium text-gray-400">Overall Score</p>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-4xl font-bold text-white">{Math.round(overallSentiment)}</span>
                    <span className="text-sm text-gray-500">/ 100</span>
                  </div>
                  <p className={`text-xs font-medium mt-2 ${overallSentiment >= 55 ? 'text-emerald-400' : overallSentiment <= 45 ? 'text-rose-400' : 'text-gray-400'}`}>
                    {overallSentiment >= 55 ? 'Bullish Outlook' : overallSentiment <= 45 ? 'Bearish Outlook' : 'Neutral Outlook'}
                  </p>
                </div>
                <div className="relative h-20 w-20">
                  <svg className="h-full w-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-gray-700"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                    <path
                      className={`${overallSentiment >= 55 ? 'text-emerald-500' : overallSentiment <= 45 ? 'text-rose-500' : 'text-purple-500'}`}
                      strokeDasharray={`${gaugePercent}, 100`}
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="h-6 w-6 text-gray-500" />
                  </div>
                </div>
              </div>

              {sentiment.isLoading ? (
                <LoadingSpinner />
              ) : (
                <>
                  {sentiment.trend && sentiment.trend.length > 0 && (
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">7-Day Trend</p>
                        <span className="text-xs text-emerald-400 font-medium">+2.4%</span>
                      </div>
                      <SentimentTrendSparkline data={sentiment.trend} />
                    </div>
                  )}

                  <div className="space-y-6">
                    {sentiment.topPositive?.length > 0 && (
                      <SentimentHighlightsList title="Top Bullish Signals" data={sentiment.topPositive} positive />
                    )}
                    {sentiment.topNegative?.length > 0 && (
                      <SentimentHighlightsList title="Top Bearish Signals" data={sentiment.topNegative} positive={false} />
                    )}
                  </div>
                </>
              )}
            </div>
          </section>

          {/* Event Calendar */}
          <section className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/5">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
                  <CalendarDays className="h-5 w-5" />
                </div>
                <h2 className="text-lg font-bold text-white">Event Calendar</h2>
              </div>
              <button onClick={() => events.refresh()} className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors">
                <RefreshCw className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6">
              {events.isLoading ? (
                <LoadingSpinner />
              ) : filteredEvents.length === 0 ? (
                <div className="text-center py-8 text-gray-500">No upcoming events</div>
              ) : (
                <div className="space-y-3">
                  {filteredEvents.slice(0, 5).map((event, index: number) => (
                    <motion.div
                      key={event.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="flex gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 hover:bg-white/[0.05] transition-colors"
                    >
                      <div className="flex flex-col items-center justify-center rounded-lg bg-white/5 px-3 py-2 min-w-[60px]">
                        <span className="text-xs font-medium text-gray-400">{event.date.split(' ')[0]}</span>
                        <span className="text-lg font-bold text-white">{event.date.split(' ')[1]}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="font-medium text-white truncate">{event.title}</h4>
                          <span className={`flex-shrink-0 h-2 w-2 rounded-full ${event.impact === 'High' ? 'bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]' :
                              event.impact === 'Medium' ? 'bg-amber-500' : 'bg-blue-500'
                            }`} />
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{event.time} • {event.geography}</p>
                        <div className="flex gap-2 mt-2">
                          {(event.relatedTickers || []).slice(0, 2).map((ticker: string) => (
                            <span key={ticker} className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-white/10 text-gray-300">
                              {ticker}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

// --- Helper Components ---

function FilterSelect({ label, value, onChange, options }: FilterSelectProps) {
  return (
    <div className="space-y-2">
      <label className="text-xs font-semibold uppercase tracking-wider text-gray-500">{label}</label>
      <div className="relative">
        <select
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="w-full appearance-none rounded-lg border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500 transition-all"
        >
          {options.map((option) => (
            <option key={option} value={option} className="bg-gray-900 text-white">
              {option}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500 pointer-events-none" />
      </div>
    </div>
  );
}

type FilterSelectProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
};

type MoversTabsProps = {
  gainers: MoverEntry[];
  losers: MoverEntry[];
};

function MoversTabs({ gainers, losers }: MoversTabsProps) {
  const [activeTab, setActiveTab] = useState<'gainers' | 'losers'>('gainers');
  const data = activeTab === 'gainers' ? gainers : losers;

  return (
    <div className="space-y-4">
      <div className="flex p-1 rounded-lg bg-white/5 border border-white/5">
        <button
          onClick={() => setActiveTab('gainers')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${activeTab === 'gainers'
              ? 'bg-emerald-500/20 text-emerald-400 shadow-sm'
              : 'text-gray-400 hover:text-white'
            }`}
        >
          Top Gainers
        </button>
        <button
          onClick={() => setActiveTab('losers')}
          className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${activeTab === 'losers'
              ? 'bg-rose-500/20 text-rose-400 shadow-sm'
              : 'text-gray-400 hover:text-white'
            }`}
        >
          Top Losers
        </button>
      </div>

      <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
        <table className="w-full text-left text-sm min-w-[400px]">
          <thead>
            <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-gray-500">
              <th className="px-4 py-3 font-semibold">Ticker</th>
              <th className="px-4 py-3 font-semibold text-right">Price</th>
              <th className="px-4 py-3 font-semibold text-right">Change</th>
              <th className="px-4 py-3 font-semibold text-right">Vol</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                  No data available
                </td>
              </tr>
            ) : (
              data.slice(0, 5).map((entry, index) => (
                <motion.tr
                  key={entry.ticker}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group hover:bg-white/[0.02] transition-colors"
                >
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="font-bold text-white">{entry.ticker}</span>
                      <span className="text-xs text-gray-500 truncate max-w-[100px]">{entry.company}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-gray-300">
                    ${entry.currentPrice ? entry.currentPrice.toFixed(2) : 'N/A'}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${entry.priceChange >= 0
                        ? 'bg-emerald-500/10 text-emerald-400'
                        : 'bg-rose-500/10 text-rose-400'
                      }`}>
                      {entry.priceChange >= 0 ? '+' : ''}{entry.priceChange?.toFixed(2)}%
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right text-xs text-gray-500 font-mono">
                    {entry.volume}
                  </td>
                </motion.tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
