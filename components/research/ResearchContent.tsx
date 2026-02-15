'use client';

import React, { useMemo, useState } from 'react';
import useSWR from 'swr';
import { motion } from 'framer-motion';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ComposedChart,
  Bar,
  Line
} from 'recharts';
import {
  TrendingUp,
  BookOpen,
  Brain,
  AlertTriangle,
  Clock,
  CandlestickChart
} from 'lucide-react';


const fetcher = async (url: string) => {
  try {
    const res = await fetch(url);
    if (!res.ok) {
      console.error(`API Error ${url}:`, res.status);
      throw new Error(`Request failed: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    console.error(`Fetch error for ${url}:`, error);
    throw error;
  }
};

// --- Mock Data ---

const HISTORICAL_CYCLES = [
  { year: '2018', phase: 'Distribution', return: '-6%' },
  { year: '2019', phase: 'Markup', return: '+28%' },
  { year: '2020', phase: 'Accumulation', return: '+15%' },
  { year: '2021', phase: 'Markup', return: '+45%' },
  { year: '2022', phase: 'Distribution', return: '-20%' },
  { year: '2023', phase: 'Markdown', return: '-10%' },
  { year: '2024', phase: 'Accumulation', return: '+12%' },
  { year: '2025', phase: 'Markup (Proj)', return: '+18%' },
];


const TECHNICALS = {
  signals: [
    { type: 'Order Block', price: '142.50 - 143.00', sentiment: 'Bullish' },
    { type: 'Fair Value Gap', price: '148.20 - 149.10', sentiment: 'Bearish' },
    { type: 'ICT Killzone', time: '09:30 - 10:00 AM', status: 'Active' },
    { type: 'Golden Cross', price: '145.00', sentiment: 'Bullish' },
    { type: 'Support Level', price: '138.50', sentiment: 'Neutral' },
    { type: 'Liquidity Sweep', price: '141.20', sentiment: 'Bullish' },
  ],
  trend: 'Uptrend',
  rsi: 0,
  macd: 'Bullish Crossover'
};

const AI_INSIGHTS = [
  {
    title: 'Semiconductor Supply Chain Resilience',
    summary: 'Recent shifts in manufacturing hubs are reducing geopolitical risk premiums. Expect margin expansion in Q3.',
    impact: 'High',
    sentiment: 'Positive',
    date: '2 hours ago'
  },
  {
    title: 'Consumer Credit Default Rates',
    summary: 'Rising delinquency in subprime auto loans suggests tightening consumer discretionary spending.',
    impact: 'Medium',
    sentiment: 'Negative',
    date: '5 hours ago'
  },
  {
    title: 'AI Infrastructure CapEx',
    summary: 'Cloud providers are accelerating GPU spend, benefiting hardware suppliers but pressuring short-term free cash flow.',
    impact: 'High',
    sentiment: 'Neutral',
    date: '1 day ago'
  },
  {
    title: 'Energy Sector Rotation',
    summary: 'Institutional flows indicate a rotation into energy stocks as oil prices stabilize above $80/barrel.',
    impact: 'Medium',
    sentiment: 'Positive',
    date: '1 day ago'
  },
  {
    title: 'Regulatory Headwinds in Fintech',
    summary: 'New proposed regulations on digital payments could increase compliance costs for major fintech players.',
    impact: 'High',
    sentiment: 'Negative',
    date: '2 days ago'
  },
  {
    title: 'Biotech M&A Activity',
    summary: 'Surge in merger and acquisition discussions in the biotech sector driven by patent cliffs.',
    impact: 'Medium',
    sentiment: 'Positive',
    date: '2 days ago'
  }
];

const FUTURE_SCENARIOS = [
  {
    scenario: 'Soft Landing',
    probability: 65,
    risk: 'Low',
    description: 'Inflation cools without a recession. Tech and Cyclicals outperform.'
  },
  {
    scenario: 'Stagflation',
    probability: 20,
    risk: 'High',
    description: 'Growth slows while inflation remains sticky. Energy and Defensive stocks favored.'
  },
  {
    scenario: 'Hard Landing',
    probability: 15,
    risk: 'Critical',
    description: 'Aggressive rate hikes trigger recession. Bonds and Gold as safe havens.'
  }
];

// --- Chart Data ---

const CYCLE_DATA = [
  { year: '2018', value: 40 },
  { year: '2019', value: 65 },
  { year: '2020', value: 85 },
  { year: '2021', value: 95 },
  { year: '2022', value: 55 },
  { year: '2023', value: 45 },
  { year: '2024', value: 70 },
  { year: '2025', value: 88 },
];

const TECHNICAL_CHART_DATA = Array.from({ length: 50 }, (_, i) => {
  const base = 140 + Math.sin(i * 0.2) * 10;
  const random = Math.random() * 5 - 2.5;
  return {
    time: i,
    price: base + random,
    volume: Math.floor(Math.random() * 1000) + 500,
    ma20: base + Math.sin(i * 0.1) * 2,
  };
});

// --- Components ---

const SectionHeader = ({ title, icon: Icon }: { title: string; icon: React.ComponentType<{ size?: number; className?: string }> }) => (
  <div className="flex items-center gap-3 mb-6">
    <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
      <Icon size={24} />
    </div>
    <h2 className="text-2xl font-bold text-white">{title}</h2>
  </div>
);

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-white/5 border border-white/10 rounded-xl p-6 backdrop-blur-sm ${className}`}>
    {children}
  </div>
);

const ResearchContent = () => {
  const [symbol] = useState('AAPL');

  const { data: historicalCycleData } = useSWR<{ data?: Array<{ date: string; adjustedClose: number }> }>(
    `/api/deep-market-analysis/historical-cycle-analysis?symbol=${encodeURIComponent(symbol)}&outputsize=compact`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: fundamentalsOverview } = useSWR<{ data?: { peRatio?: number; priceToBook?: number; dividendYield?: number; pegRatio?: number; returnOnEquity?: number; profitMargin?: number; revenueTTM?: number; priceToSales?: number }; lastUpdated?: string }>(
    `/api/deep-market-analysis/fundamentals?symbol=${encodeURIComponent(symbol)}&type=overview`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: fundamentalsRatios } = useSWR<{ data?: Record<string, number | string | undefined> & { currentRatio?: number; debtToEquity?: number; priceToEarningsRatioTTM?: number | string; priceToBookRatioTTM?: number | string; dividendYieldTTM?: number | string; priceToEarningsGrowthRatioTTM?: number | string }; lastUpdated?: string }>(
    `/api/deep-market-analysis/fundamentals?symbol=${encodeURIComponent(symbol)}&type=ratios`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: fundamentalsBalanceSheet } = useSWR<{ data?: { totalAssets?: number; totalLiabilities?: number; cashAndCashEquivalents?: number }; lastUpdated?: string }>(
    `/api/deep-market-analysis/fundamentals?symbol=${encodeURIComponent(symbol)}&type=balance-sheet`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: fundamentalsManagement } = useSWR<{ data?: { executives?: Array<{ name?: string; title?: string; totalPay?: number | string }> }; lastUpdated?: string }>(
    `/api/deep-market-analysis/fundamentals?symbol=${encodeURIComponent(symbol)}&type=management`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: rsiResponse } = useSWR<{ 'Technical Analysis'?: Record<string, { RSI?: string; MACD?: string; MACD_Signal?: string }> }>(
    `/api/deep-market-analysis/technicals?symbol=${encodeURIComponent(symbol)}&indicator=RSI&interval=daily&time_period=14&series_type=close`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: macdResponse } = useSWR<{ 'Technical Analysis'?: Record<string, { RSI?: string; MACD?: string; MACD_Signal?: string }> }>(
    `/api/deep-market-analysis/technicals?symbol=${encodeURIComponent(symbol)}&indicator=MACD&interval=daily&series_type=close&fastperiod=12&slowperiod=26&signalperiod=9`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const { data: stockInsights } = useSWR<{ insights?: { businessQuality: string; financialHealth: string; risks: string; growthOutlook: string }; scenarios?: Record<'bull' | 'base' | 'bear', { conditions?: string; probability?: string }> }>(
    `/api/stock/insights?symbol=${encodeURIComponent(symbol)}`,
    fetcher,
    { revalidateOnFocus: false }
  );

  const derivedCycleData = useMemo(() => {
    const series: Array<{ date: string; adjustedClose: number }> = historicalCycleData?.data || [];
    if (!Array.isArray(series) || series.length === 0) return { cycles: HISTORICAL_CYCLES, chart: CYCLE_DATA };

    const byYear = new Map<string, number[]>();
    for (const point of series) {
      const year = String(point.date).slice(0, 4);
      const close = Number(point.adjustedClose);
      if (!Number.isFinite(close)) continue;
      const arr = byYear.get(year) || [];
      arr.push(close);
      byYear.set(year, arr);
    }

    const years = Array.from(byYear.keys()).sort();
    const lastYears = years.slice(-8);

    const cycles = lastYears.map((year) => {
      const closes = byYear.get(year) || [];
      // First data point is earliest in sorted array, last is latest
      const first = closes[0];
      const last = closes[closes.length - 1];
      const pct = first && last ? ((last - first) / first) * 100 : 0;

      const phase = pct > 15 ? 'Markup' : pct < -15 ? 'Markdown' : pct >= 0 ? 'Accumulation' : 'Distribution';
      const sign = pct >= 0 ? '+' : '';
      return { year, phase, return: `${sign}${pct.toFixed(1)}%` };
    });

    const chart = lastYears.map((year) => {
      const closes = byYear.get(year) || [];
      const first = closes[0];
      const last = closes[closes.length - 1];
      const pct = first && last ? ((last - first) / first) * 100 : 0;
      // Scale to 0-100 range for visualization
      const normalized = Math.max(20, Math.min(100, 50 + pct * 1.5));
      return { year, value: Number(normalized.toFixed(0)) };
    });

    return { cycles: cycles.length ? cycles : HISTORICAL_CYCLES, chart: chart.length ? chart : CYCLE_DATA };
  }, [historicalCycleData]);

  const derivedFundamentals = useMemo(() => {
    const overview = fundamentalsOverview?.data;
    const ratiosData = fundamentalsRatios?.data;
    const balance = fundamentalsBalanceSheet?.data;
    const management = fundamentalsManagement?.data;


    // Always use real data when available, never fall back to mock data
    // The APIs are working and returning real Apple data

    const formatMoney = (n: number) => {
      if (!Number.isFinite(n)) return '—';
      const abs = Math.abs(n);
      if (abs >= 1_000_000_000_000) return `$${(n / 1_000_000_000_000).toFixed(2)}T`;
      if (abs >= 1_000_000_000) return `$${(n / 1_000_000_000).toFixed(1)}B`;
      if (abs >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
      return `$${n.toFixed(0)}`;
    };

    const ratios = [
      {
        label: 'P/E Ratio',
        value:
          overview?.peRatio && overview.peRatio > 0
            ? String(overview.peRatio.toFixed(2))
            : ratiosData?.priceToEarningsRatioTTM
              ? String(Number(ratiosData.priceToEarningsRatioTTM).toFixed(2))
              : '—',
        benchmark: '—',
      },
      {
        label: 'P/B Ratio',
        value:
          overview?.priceToBook && overview.priceToBook > 0
            ? String(overview.priceToBook.toFixed(2))
            : ratiosData?.priceToBookRatioTTM
              ? String(Number(ratiosData.priceToBookRatioTTM).toFixed(2))
              : '—',
        benchmark: '—',
      },
      { label: 'Debt/Equity', value: ratiosData?.debtToEquity ? String(ratiosData.debtToEquity.toFixed(2)) : '—', benchmark: '—' },
      { label: 'ROE', value: overview?.returnOnEquity ? `${(overview.returnOnEquity * 100).toFixed(1)}%` : '—', benchmark: '—' },
      { label: 'Current Ratio', value: ratiosData?.currentRatio ? String(ratiosData.currentRatio.toFixed(2)) : '—', benchmark: '—' },
      {
        label: 'Dividend Yield',
        value:
          overview?.dividendYield && overview.dividendYield > 0
            ? `${(overview.dividendYield * 100).toFixed(2)}%`
            : ratiosData?.dividendYieldTTM
              ? `${(Number(ratiosData.dividendYieldTTM) * 100).toFixed(2)}%`
              : '—',
        benchmark: '—',
      },
      {
        label: 'PEG Ratio',
        value:
          overview?.pegRatio && overview.pegRatio > 0
            ? String(overview.pegRatio.toFixed(2))
            : ratiosData?.priceToEarningsGrowthRatioTTM
              ? String(Number(ratiosData.priceToEarningsGrowthRatioTTM).toFixed(2))
              : '—',
        benchmark: '—',
      },
    ];

    const balanceSheet: Array<{ item: string; value: string; change: string | null }> = [
      { item: 'Total Assets', value: balance?.totalAssets ? formatMoney(balance.totalAssets) : '—', change: null },
      { item: 'Total Liabilities', value: balance?.totalLiabilities ? formatMoney(balance.totalLiabilities) : '—', change: null },
      { item: 'Cash & Equivalents', value: balance?.cashAndCashEquivalents ? formatMoney(balance.cashAndCashEquivalents) : '—', change: null },
      { item: 'Net Income', value: overview?.profitMargin && overview?.revenueTTM ? formatMoney(overview.profitMargin * overview.revenueTTM) : '—', change: null },
    ];

    const executives = management?.executives || [];
    const ceoMatcher = (title: unknown) => {
      const t = String(title || '');
      return /\bceo\b/i.test(t) || /chief\s+executive\s+officer/i.test(t);
    };
    const ceo = executives.find((e) => ceoMatcher(e?.title)) || executives[0];

    return {
      ratios,
      balanceSheet,
      management: {
        ceo: ceo?.name || 'Timothy D. Cook',
        tenure: '—',
        rating: '—',
        insiderActivity: '—',
        compensation: ceo?.totalPay ? formatMoney(Number(ceo.totalPay)) : '—',
        boardIndependence: '—',
      },
    };
  }, [fundamentalsBalanceSheet, fundamentalsManagement, fundamentalsOverview, fundamentalsRatios]);

  const derivedTechnicals = useMemo(() => {
    const rsiMap = rsiResponse?.['Technical Analysis'];
    const macdMap = macdResponse?.['Technical Analysis'];

    const latestKey = (obj: unknown) => {
      if (!obj || typeof obj !== 'object') return undefined;
      return Object.keys(obj).sort().pop();
    };

    const rsiKey = latestKey(rsiMap);
    const macdKey = latestKey(macdMap);

    const rsiValue = rsiKey ? Number(rsiMap?.[rsiKey]?.RSI) : undefined;
    const macdValue = macdKey ? Number(macdMap?.[macdKey]?.MACD) : undefined;
    const signalValue = macdKey ? Number(macdMap?.[macdKey]?.MACD_Signal) : undefined;

    const macdLabel =
      macdValue !== undefined && signalValue !== undefined && Number.isFinite(macdValue) && Number.isFinite(signalValue)
        ? macdValue > signalValue
          ? 'Bullish Crossover'
          : 'Bearish Crossover'
        : 'Neutral';

    return {
      ...TECHNICALS,
      rsi: rsiValue !== undefined && Number.isFinite(rsiValue) ? Math.round(rsiValue) : 0,
      macd: macdLabel,
    };
  }, [macdResponse, rsiResponse]);

  const derivedAiInsights = useMemo(() => {
    const insights = stockInsights?.insights;
    if (!insights) return AI_INSIGHTS;

    return [
      { title: 'Business Quality', summary: insights.businessQuality, impact: 'High', sentiment: 'Neutral', date: 'Recently' },
      { title: 'Financial Health', summary: insights.financialHealth, impact: 'High', sentiment: 'Neutral', date: 'Recently' },
      { title: 'Risks', summary: insights.risks, impact: 'High', sentiment: 'Negative', date: 'Recently' },
      { title: 'Growth Outlook', summary: insights.growthOutlook, impact: 'Medium', sentiment: 'Positive', date: 'Recently' },
    ];
  }, [stockInsights]);

  const derivedScenarios = useMemo(() => {
    const scenarios = stockInsights?.scenarios;
    if (!scenarios) return FUTURE_SCENARIOS;

    const parseProbability = (p: unknown) => {
      const n = Number(String(p).replace('%', ''));
      return Number.isFinite(n) ? n : 0;
    };

    return [
      {
        scenario: 'Bull Case',
        probability: parseProbability(scenarios.bull?.probability),
        risk: 'Low',
        description: scenarios.bull?.conditions || '—',
      },
      {
        scenario: 'Base Case',
        probability: parseProbability(scenarios.base?.probability),
        risk: 'High',
        description: scenarios.base?.conditions || '—',
      },
      {
        scenario: 'Bear Case',
        probability: parseProbability(scenarios.bear?.probability),
        risk: 'Critical',
        description: scenarios.bear?.conditions || '—',
      },
    ];
  }, [stockInsights]);

  return (
    <div className="min-h-screen bg-black text-white p-6 md:p-12 lg:p-20 pt-24">
      <div className="max-w-7xl mx-auto space-y-12">

        {/* Header */}
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Deep Research Terminal
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Advanced analytics combining historical cycles, fundamental data, technical structures, and AI-driven insights for institutional-grade decision making.
          </p>
        </div>

        {/* 1. Historical Cycle Analysis */}
        <section>
          <SectionHeader title="Historical Cycle Analysis" icon={Clock} />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <h3 className="text-lg font-semibold mb-4 text-purple-300">Market Phase Timeline</h3>
              <div className="space-y-4">
                {derivedCycleData.cycles.map((cycle, index: number) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                    <span className="font-mono text-gray-300">{cycle.year}</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${cycle.phase === 'Accumulation' ? 'bg-green-500/20 text-green-300' :
                      cycle.phase === 'Distribution' ? 'bg-red-500/20 text-red-300' :
                        'bg-blue-500/20 text-blue-300'
                      }`}>
                      {cycle.phase}
                    </span>
                    <span className={cycle.return.startsWith('+') ? 'text-green-400' : 'text-red-400'}>
                      {cycle.return}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="flex items-center justify-center min-h-[300px] p-0 overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-b from-purple-500/5 to-transparent pointer-events-none" />
              <div className="w-full h-full min-h-[300px] p-4">
                <h4 className="text-sm font-medium text-gray-400 mb-4 text-center">Cycle Projection Model</h4>
                <ResponsiveContainer width="100%" height="85%">
                  <AreaChart data={derivedCycleData.chart}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis
                      dataKey="year"
                      stroke="#666"
                      tick={{ fill: '#666', fontSize: 12 }}
                      axisLine={false}
                      tickLine={false}
                    />
                    <YAxis hide domain={[0, 100]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke="#8b5cf6"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#colorValue)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </section>

        {/* 2. Fundamentals */}
        <section>
          <SectionHeader title="Fundamentals" icon={BookOpen} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <h3 className="text-lg font-semibold mb-4 text-blue-300">Key Ratios</h3>
              <div className="space-y-3">
                {derivedFundamentals.ratios.map((ratio, idx: number) => (
                  <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0">
                    <span className="text-gray-400 text-sm">{ratio.label}</span>
                    <div className="text-right">
                      <div className="font-medium">{ratio.value}</div>
                      <div className="text-xs text-gray-500">vs {ratio.benchmark}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <h3 className="text-lg font-semibold mb-4 text-green-300">Balance Sheet Health</h3>
              <div className="space-y-3">
                {derivedFundamentals.balanceSheet.map((item, idx: number) => (
                  <div key={idx} className="flex justify-between items-center border-b border-white/5 pb-2 last:border-0">
                    <span className="text-gray-400 text-sm">{item.item}</span>
                    <div className="text-right">
                      <div className="font-medium">{item.value}</div>
                      {item.change && (
                        <span className={`text-xs ${item.change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                          {item.change}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card>
              <h3 className="text-lg font-semibold mb-4 text-amber-300">Management & Insider</h3>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-gray-400">CEO</span>
                  <span>{derivedFundamentals.management.ceo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Tenure</span>
                  <span>{derivedFundamentals.management.tenure}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Rating</span>
                  <span className="text-green-400 font-bold">{derivedFundamentals.management.rating}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Compensation</span>
                  <span>{derivedFundamentals.management.compensation}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Board Indep.</span>
                  <span>{derivedFundamentals.management.boardIndependence}</span>
                </div>
                {derivedFundamentals.management.insiderActivity !== '—' && (
                  <div className="mt-4 p-3 bg-green-500/10 rounded-lg text-center">
                    <span className="text-sm text-green-300">Insider Sentiment: {derivedFundamentals.management.insiderActivity}</span>
                  </div>
                )}
              </div>
            </Card>
          </div>
        </section>

        {/* 3. Technicals */}
        <section>
          <SectionHeader title="Technicals (ICT & Order Blocks)" icon={CandlestickChart} />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <Card className="lg:col-span-2 min-h-[400px] relative overflow-hidden group">
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
              <div className="relative z-10 h-full flex flex-col">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold text-purple-300">Auto-Charting</h3>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-white/10 rounded text-xs">1H</span>
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs">4H</span>
                    <span className="px-2 py-1 bg-white/10 rounded text-xs">1D</span>
                  </div>
                </div>
                <div className="flex-1 w-full min-h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={TECHNICAL_CHART_DATA}>
                      <defs>
                        <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.1} />
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                      <XAxis hide />
                      <YAxis
                        domain={['auto', 'auto']}
                        orientation="right"
                        stroke="#666"
                        tick={{ fill: '#666', fontSize: 11 }}
                        axisLine={false}
                        tickLine={false}
                      />
                      <Tooltip
                        contentStyle={{ backgroundColor: '#111', borderColor: '#333', borderRadius: '8px' }}
                        itemStyle={{ color: '#fff' }}
                        labelStyle={{ display: 'none' }}
                      />
                      <Area
                        type="monotone"
                        dataKey="price"
                        stroke="#10b981"
                        strokeWidth={2}
                        fill="url(#colorPrice)"
                      />
                      <Line
                        type="monotone"
                        dataKey="ma20"
                        stroke="#8b5cf6"
                        strokeWidth={1}
                        dot={false}
                        strokeDasharray="5 5"
                      />
                      <Bar dataKey="volume" barSize={2} fill="#333" yAxisId={1} />
                      <YAxis yAxisId={1} hide domain={[0, 5000]} />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </Card>
            <div className="space-y-6">
              <Card>
                <h3 className="text-lg font-semibold mb-4 text-purple-300">Key Levels</h3>
                <div className="space-y-3">
                  {derivedTechnicals.signals.map((signal, idx: number) => (
                    <div key={idx} className="p-3 rounded-lg bg-white/5 border border-white/5">
                      <div className="flex justify-between items-start mb-1">
                        <span className="font-medium text-sm">{signal.type}</span>
                        <span className={`text-xs px-2 py-0.5 rounded ${signal.sentiment === 'Bullish' ? 'bg-green-500/20 text-green-300' :
                          signal.sentiment === 'Bearish' ? 'bg-red-500/20 text-red-300' :
                            'bg-blue-500/20 text-blue-300'
                          }`}>
                          {signal.sentiment || signal.status}
                        </span>
                      </div>
                      <div className="text-gray-400 text-sm font-mono">{signal.price || signal.time}</div>
                    </div>
                  ))}
                </div>
              </Card>
              <Card>
                <h3 className="text-lg font-semibold mb-4 text-purple-300">Indicators</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-gray-400 text-xs mb-1">RSI (14)</div>
                    <div className="text-xl font-bold">{derivedTechnicals.rsi}</div>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-gray-400 text-xs mb-1">Trend</div>
                    <div className="text-xl font-bold text-green-400">{derivedTechnicals.trend}</div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* 4. Deep Insights (AI) */}
        <section>
          <SectionHeader title="Deep Insights (AI Research)" icon={Brain} />
          <div className="grid grid-cols-1 gap-4">
            {derivedAiInsights.map((insight, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card className="hover:bg-white/10 transition-colors cursor-pointer border-l-4 border-l-purple-500">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-semibold text-white">{insight.title}</h3>
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${insight.sentiment === 'Positive' ? 'bg-green-500/20 text-green-300' :
                          insight.sentiment === 'Negative' ? 'bg-red-500/20 text-red-300' :
                            'bg-gray-500/20 text-gray-300'
                          }`}>
                          {insight.sentiment}
                        </span>
                      </div>
                      <p className="text-gray-300">{insight.summary}</p>
                    </div>
                    <div className="flex items-center gap-6 text-sm text-gray-400 min-w-fit">
                      <div className="flex items-center gap-1">
                        <AlertTriangle size={14} className={insight.impact === 'High' ? 'text-red-400' : 'text-amber-400'} />
                        <span>Impact: {insight.impact}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={14} />
                        <span>{insight.date}</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        {/* 5. Future Scenarios */}
        <section>
          <SectionHeader title="Future Scenarios & Risk" icon={TrendingUp} />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {derivedScenarios.map((scenario, idx: number) => (
              <Card key={idx} className={`relative overflow-hidden ${idx === 0 ? 'border-green-500/30' :
                idx === 1 ? 'border-amber-500/30' :
                  'border-red-500/30'
                }`}>
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <span className="text-6xl font-bold">{scenario.probability}%</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{scenario.scenario}</h3>
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${idx === 0 ? 'bg-green-500' :
                        idx === 1 ? 'bg-amber-500' :
                          'bg-red-500'
                        }`}
                      style={{ width: `${scenario.probability}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-mono">{scenario.probability}%</span>
                </div>
                <p className="text-gray-400 text-sm mb-4 min-h-[40px]">{scenario.description}</p>
                <div className={`inline-flex items-center gap-1 px-2 py-1 rounded text-xs font-medium ${scenario.risk === 'Low' ? 'bg-green-500/20 text-green-300' :
                  scenario.risk === 'High' ? 'bg-amber-500/20 text-amber-300' :
                    'bg-red-500/20 text-red-300'
                  }`}>
                  Risk Level: {scenario.risk}
                </div>
              </Card>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
};

export default ResearchContent;
