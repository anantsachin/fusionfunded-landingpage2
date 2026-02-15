'use client';

import React, { useState } from 'react';
import {
  Sparkles,
  Zap,
  PieChart,
  Activity,
  ShieldAlert,
  Brain,
  MessageSquare,
  BarChart3,
  AlertTriangle,
  Heart,
  RefreshCw,
  ArrowRight,
  Loader2,
  Info,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getSymbolInfo } from '@/lib/api/supported-symbols';

interface TradeIdea {
  entry: string;
  sl: string;
  tp: string;
  rr: string;
  confidence: string;
  direction: string;
  reasoning: string;
}

interface PortfolioReport {
  risk: number;
  div: string;
  health: string;
  recommendations?: string[];
  totalValue?: number;
  expectedReturn?: number;
  volatility?: number;
}

interface ScenarioResult {
  impactPercentage: number;
  explanation: string;
  confidence: string;
}

interface RiskAssessment {
  riskLevel: string;
  riskScore: number;
  warnings: string[];
  leverage: number;
  positionSize: string;
  recommendations: string[];
}

// --- Specialized Feature Components ---

const MarketAssistant = () => {
  const [query, setQuery] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleExplain = async () => {
    if (!query) return;
    setIsThinking(true);
    setResult(null);

    try {
      const symbol = query.toUpperCase();
      const symbolInfo = getSymbolInfo(symbol);

      if (!symbolInfo.supported) {
        if (symbolInfo.type === 'crypto') {
          setResult(`❌ ${symbolInfo.name}. Try using the Trade Idea Generator with Alpha Vantage API for crypto data, or search for stocks like AAPL, TSLA, or MSFT.`);
        } else {
          setResult(`❌ Symbol "${symbol}" not found. Try popular stocks: AAPL, TSLA, MSFT, GOOGL, AMZN, or NVDA.`);
        }
        return;
      }

      const response = await fetch(`/api/ai-copilot-api/market-data/finnhub?function=explain&symbol=${encodeURIComponent(symbol)}`);
      const data = await response.json();

      if (data.explanation && !data.explanation.includes('$0.00')) {
        setResult(data.explanation);
      } else {
        setResult(`Unable to fetch data for ${symbol}. Please try again later.`);
      }
    } catch {
      setResult('Unable to fetch market data at the moment. Please try again later.');
    } finally {
      setIsThinking(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400">
          <MessageSquare className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">Market Assistant</h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">Instant explanations for complex market moves.</p>

      <div className="space-y-4 flex-grow">
        <div className="relative">
          <input
            type="text"
            placeholder="Ask about a market move..."
            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            onClick={handleExplain}
            disabled={isThinking || !query}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-blue-500 text-white disabled:opacity-50 transition-all"
          >
            {isThinking ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowRight className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence mode="wait">
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-sm text-blue-200/80 italic leading-relaxed"
            >
              {result}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Popular Symbols */}
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-xs text-gray-500 mb-2">Popular Symbols</div>
          <div className="flex flex-wrap gap-1">
            {['AAPL', 'TSLA', 'MSFT', 'GOOGL', 'AMZN', 'NVDA'].map(symbol => (
              <button
                key={symbol}
                onClick={() => setQuery(symbol)}
                className="px-2 py-1 text-xs bg-white/10 border border-white/20 rounded text-gray-300 hover:bg-white/20 hover:text-white transition-all"
              >
                {symbol}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TradeIdeaGenerator = () => {
  const [ticker, setTicker] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [idea, setIdea] = useState<TradeIdea | null>(null);

  const generateIdea = async () => {
    if (!ticker) return;
    setIsGenerating(true);
    setIdea(null);
    try {
      // Convert symbols for Alpha Vantage
      let symbol = ticker.toUpperCase();
      if (symbol === 'BTC') symbol = 'BTCUSD'; // Alpha Vantage format
      if (symbol === 'ETH') symbol = 'ETHUSD'; // Alpha Vantage format

      const response = await fetch(`/api/ai-copilot-api/market-data/alpha-vantage?function=trade-idea&symbol=${symbol}`);
      const tradeIdea = await response.json();

      if (tradeIdea.entry) {
        setIdea({
          entry: tradeIdea.entry.toFixed(2),
          sl: tradeIdea.stopLoss.toFixed(2),
          tp: tradeIdea.takeProfit.toFixed(2),
          rr: tradeIdea.riskRewardRatio.toFixed(1),
          confidence: tradeIdea.confidence,
          direction: tradeIdea.direction,
          reasoning: tradeIdea.reasoning
        });
      } else {
        setIdea({
          entry: '0.00',
          sl: '0.00',
          tp: '0.00',
          rr: '0.0',
          confidence: 'Low',
          direction: 'Long',
          reasoning: 'Unable to generate trade idea. This symbol may not be supported. Try stocks like AAPL, TSLA, or MSFT.'
        });
      }
    } catch {
      setIdea({
        entry: '0.00',
        sl: '0.00',
        tp: '0.00',
        rr: '0.0',
        confidence: 'Low',
        direction: 'Long',
        reasoning: 'Unable to generate trade idea at the moment. Please try again later.'
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400">
          <Zap className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">Trade Idea Generator</h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">AI-driven setups with precise TP/SL levels.</p>

      <div className="space-y-4 flex-grow">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Symbol (e.g. BTC)"
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white uppercase placeholder:normal-case focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
            value={ticker}
            onChange={(e) => setTicker(e.target.value)}
          />
          <button
            onClick={generateIdea}
            disabled={isGenerating || !ticker}
            className="px-4 py-3 rounded-xl bg-purple-600 text-white text-sm font-bold disabled:opacity-50 hover:bg-purple-500 transition-all"
          >
            {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : 'GENERATE'}
          </button>
        </div>

        <AnimatePresence>
          {idea && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-2"
            >
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'ENTRY', val: idea.entry, col: 'text-blue-400' },
                  { label: 'STOP', val: idea.sl, col: 'text-rose-400' },
                  { label: 'TARGET', val: idea.tp, col: 'text-emerald-400' },
                ].map((item) => (
                  <div key={item.label} className="bg-white/5 border border-white/10 rounded-xl p-3 text-center">
                    <div className="text-[10px] text-gray-500 mb-1">{item.label}</div>
                    <div className={`text-sm font-mono font-bold ${item.col}`}>{item.val}</div>
                  </div>
                ))}
              </div>
              {idea.reasoning && (
                <div className="p-3 rounded-xl bg-purple-500/5 border border-purple-500/10">
                  <div className="text-xs text-purple-400 mb-1">Analysis</div>
                  <div className="text-xs text-gray-300">{idea.reasoning}</div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Popular Symbols */}
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          <div className="text-xs text-gray-500 mb-2">Popular Symbols</div>
          <div className="flex flex-wrap gap-1">
            {['AAPL', 'TSLA', 'MSFT', 'BTC', 'ETH', 'NVDA'].map(symbol => (
              <button
                key={symbol}
                onClick={() => setTicker(symbol)}
                className="px-2 py-1 text-xs bg-white/10 border border-white/20 rounded text-gray-300 hover:bg-white/20 hover:text-white transition-all"
              >
                {symbol}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PortfolioCopilot = () => {
  const [portfolioData, setPortfolioData] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [report, setReport] = useState<PortfolioReport | null>(null);

  const scanPortfolio = async () => {
    if (!portfolioData) return;
    setIsScanning(true);
    setReport(null);
    try {
      const symbols = portfolioData.split(',').map(s => s.trim().toUpperCase()).filter(s => s);
      if (symbols.length === 0) {
        setReport({ risk: 0, div: '0%', health: 'Invalid' });
        return;
      }

      const response = await fetch(`/api/ai-copilot-api/market-data/financial-modeling-prep?function=portfolio&symbol=${symbols[0]}`);
      const analysis = await response.json();
      if (analysis.riskScore !== undefined) {
        setReport({
          risk: analysis.riskScore,
          div: `${analysis.diversificationScore.toFixed(1)}%`,
          health: analysis.portfolioHealth,
          recommendations: analysis.recommendations,
          totalValue: analysis.totalValue,
          expectedReturn: analysis.expectedReturn,
          volatility: analysis.volatility
        });
      } else {
        setReport({
          risk: 0,
          div: '0%',
          health: 'Error',
          recommendations: ['Unable to analyze portfolio. Please check your symbols and try again.'],
          totalValue: 0,
          expectedReturn: 0,
          volatility: 0
        });
      }
    } catch {
      setReport({
        risk: 0,
        div: '0%',
        health: 'Error',
        recommendations: ['Unable to analyze portfolio. Please check your symbols and try again.'],
        totalValue: 0,
        expectedReturn: 0,
        volatility: 0
      });
    } finally {
      setIsScanning(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
          <PieChart className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">Portfolio Copilot</h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">Dynamic risk and diversification optimization.</p>

      <div className="space-y-4 flex-grow">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Enter your holdings (e.g. BTC, ETH, AAPL)..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all"
            value={portfolioData}
            onChange={(e) => setPortfolioData(e.target.value)}
          />
          <button
            onClick={scanPortfolio}
            disabled={isScanning || !portfolioData}
            className="px-4 py-3 rounded-xl bg-emerald-600 text-white text-sm font-bold disabled:opacity-50 hover:bg-emerald-500 transition-all flex items-center justify-center gap-2"
          >
            {isScanning ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
          </button>
        </div>

        <AnimatePresence>
          {report && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              <div className="flex justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs text-gray-500">RISK SCORE</span>
                <span className="text-sm font-mono text-white">{report.risk}</span>
              </div>
              <div className="flex justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs text-gray-500">DIVERSIFICATION</span>
                <span className="text-sm font-mono text-white">{report.div}</span>
              </div>
              <div className="flex justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <span className="text-xs text-gray-500">HEALTH</span>
                <span className={`text-sm font-mono ${report.health === 'Excellent' ? 'text-emerald-400' :
                  report.health === 'Good' ? 'text-green-400' :
                    report.health === 'Fair' ? 'text-yellow-400' :
                      report.health === 'Error' ? 'text-red-400' :
                        'text-gray-400'
                  }`}>{report.health}</span>
              </div>
              {report.recommendations && report.recommendations.length > 0 && (
                <div className="p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
                  <div className="text-xs text-emerald-400 mb-1">Recommendations</div>
                  <ul className="text-xs text-gray-300 space-y-1">
                    {report.recommendations.map((rec: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-1">
                        <span className="text-emerald-400 mt-0.5">•</span>
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const ScenarioSimulator = () => {
  const [scenario, setScenario] = useState('');
  const [impact, setImpact] = useState<string | null>(null);
  const [isCalculating, setIsCalculating] = useState(false);
  const [scenarioResult, setScenarioResult] = useState<ScenarioResult | null>(null);

  const simulate = async () => {
    if (!scenario) return;
    setIsCalculating(true);
    setImpact(null);
    try {
      const response = await fetch(`/api/ai-copilot-api/market-data/marketstack?function=scenario&scenario=${encodeURIComponent(scenario)}`);
      const result = await response.json() as ScenarioResult;
      if (result.impactPercentage !== undefined) {
        setImpact(`${result.impactPercentage.toFixed(2)}%`);
        setScenarioResult(result);
      } else {
        setImpact('0.00%');
        setScenarioResult(null);
      }
    } catch {
      setImpact('0.00%');
      setScenarioResult(null);
    } finally {
      setIsCalculating(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-amber-500/10 text-amber-400">
          <Activity className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">Scenario Simulator</h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">Simulate market shocks on your portfolio.</p>

      <div className="space-y-4 flex-grow">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. If Oil price +10%..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all"
            value={scenario}
            onChange={(e) => setScenario(e.target.value)}
          />
          <button
            onClick={simulate}
            disabled={isCalculating || !scenario}
            className="px-4 py-3 rounded-xl bg-amber-500 text-black text-sm font-bold hover:bg-amber-400 disabled:opacity-50 transition-all"
          >
            {isCalculating ? <Loader2 className="h-4 w-4 animate-spin" /> : 'RUN'}
          </button>
        </div>

        {impact && (
          <div className="space-y-2">
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-center">
              <div className="text-[10px] text-amber-500 font-bold mb-1 uppercase tracking-widest">ESTIMATED IMPACT</div>
              <div className="text-2xl font-mono font-bold text-white">{impact}</div>
            </div>
            {scenarioResult && (
              <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/10">
                <div className="text-xs text-amber-400 mb-1">Analysis</div>
                <div className="text-xs text-gray-300">{scenarioResult.explanation}</div>
                <div className="text-xs text-gray-400 mt-2">
                  Confidence: {scenarioResult.confidence}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const RiskGuard = () => {
  const [tradeData, setTradeData] = useState('');
  const [isChecking, setIsChecking] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const [riskAssessment, setRiskAssessment] = useState<RiskAssessment | null>(null);

  const checkRisk = async () => {
    if (!tradeData) return;
    setIsChecking(true);
    setStatus(null);
    try {
      const response = await fetch(`/api/ai-copilot-api/market-data/twelve-data?function=risk&tradeDescription=${encodeURIComponent(tradeData)}`);
      const assessment = await response.json() as RiskAssessment;
      if (assessment.riskLevel) {
        setStatus(`Risk Level: ${assessment.riskLevel} (Score: ${assessment.riskScore}/100). ${assessment.warnings.length > 0 ? assessment.warnings[0] : 'No immediate threats detected.'}`);
        setRiskAssessment(assessment);
      } else {
        setStatus('Unable to assess risk at the moment. Please try again later.');
        setRiskAssessment(null);
      }
    } catch {
      setStatus('Unable to assess risk at the moment. Please try again later.');
      setRiskAssessment(null);
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-rose-500/10 text-rose-400">
          <ShieldAlert className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">Risk Guard</h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">Detection of overleverage and FOMO.</p>

      <div className="space-y-4 flex-grow">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Describe your trade (e.g. 10x long BTC)..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition-all"
            value={tradeData}
            onChange={(e) => setTradeData(e.target.value)}
          />
          <button
            onClick={checkRisk}
            disabled={isChecking || !tradeData}
            className="px-4 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-bold hover:bg-rose-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {isChecking ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldAlert className="h-4 w-4" />}
          </button>
        </div>

        {status && (
          <div className="space-y-2">
            <div className="flex items-start gap-3 p-3 rounded-xl bg-emerald-500/5 border border-emerald-500/10">
              <Info className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
              <p className="text-xs text-emerald-200/70 leading-relaxed">{status}</p>
            </div>
            {riskAssessment && (
              <div className="space-y-2">
                <div className="flex justify-between p-2 bg-white/5 rounded">
                  <span className="text-xs text-gray-500">Leverage</span>
                  <span className="text-xs font-mono text-white">{riskAssessment.leverage}x</span>
                </div>
                <div className="flex justify-between p-2 bg-white/5 rounded">
                  <span className="text-xs text-gray-500">Position Size</span>
                  <span className="text-xs font-mono text-white">${riskAssessment.positionSize}</span>
                </div>
                {riskAssessment.recommendations && riskAssessment.recommendations.length > 0 && (
                  <div className="p-2 rounded-xl bg-rose-500/5 border border-rose-500/10">
                    <div className="text-xs text-rose-400 mb-1">Recommendations</div>
                    <ul className="text-xs text-gray-300 space-y-1">
                      {riskAssessment.recommendations.slice(0, 2).map((rec: string, idx: number) => (
                        <li key={idx} className="flex items-start gap-1">
                          <span className="text-rose-400 mt-0.5">•</span>
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const PsychologyCopilot = () => {
  const [mood, setMood] = useState('');
  const [isNudging, setIsNudging] = useState(false);
  const [nudge, setNudge] = useState<string | null>(null);

  const getNudge = async () => {
    if (!mood) return;
    setIsNudging(true);
    setNudge(null);
    try {
      const response = await fetch('/api/ai-copilot-api/ai-analysis/psychology', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          type: 'discipline',
          input: mood
        })
      });
      const data = await response.json();
      if (data.nudge) {
        setNudge(data.nudge);
      } else {
        setNudge('Remember to stick to your trading plan and maintain emotional discipline.');
      }
    } catch {
      setNudge('Remember to stick to your trading plan and maintain emotional discipline.');
    } finally {
      setIsNudging(false);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
          <Brain className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-bold text-white">Psychology Copilot</h3>
      </div>
      <p className="text-sm text-gray-400 mb-4">Discipline nudges and emotional tracking.</p>

      <div className="space-y-4 flex-grow">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="How are you feeling about the market?"
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all"
            value={mood}
            onChange={(e) => setMood(e.target.value)}
          />
          <button
            onClick={getNudge}
            disabled={isNudging || !mood}
            className="px-4 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-bold hover:bg-indigo-500/20 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {isNudging ? <Loader2 className="h-4 w-4 animate-spin" /> : <Brain className="h-4 w-4" />}
          </button>
        </div>

        {nudge && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="p-4 rounded-xl bg-indigo-500/5 border border-indigo-500/10 text-sm text-indigo-200/80 italic"
          >
            &quot;{nudge}&quot;
          </motion.div>
        )}
      </div>
    </div>
  );
};

// --- Main Layout Component ---

const InteractiveCard = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    whileHover={{ y: -5 }}
    className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-6 h-full flex flex-col"
  >
    {children}
  </motion.div>
);

export default function CopilotContent() {
  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">AI Copilot Experience</h1>
          <p className="text-gray-400">Your intelligent partner for advanced trading and risk management</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium flex items-center gap-2">
            <Sparkles className="h-4 w-4" />
            <span>AI Status: Connected</span>
          </div>
          <button className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors">
            <RefreshCw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Hero / Quick Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="col-span-1 md:col-span-2 rounded-2xl border border-purple-500/20 bg-gradient-to-r from-purple-500/10 to-pink-500/10 p-6 md:p-8 flex flex-col justify-center">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-4 flex items-center gap-3">
            <Sparkles className="h-5 w-5 md:h-6 md:w-6 text-purple-400" />
            Intelligent Execution Engine
          </h2>
          <p className="text-sm md:text-base text-gray-300 max-w-2xl leading-relaxed">
            Nexalyze Copilot doesn&apos;t just display data—it processes your inputs to provide actionable intelligence. Interact with the tools below to simulate scenarios, generate ideas, and monitor your psychological edge.
          </p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-black/40 backdrop-blur-md p-6 flex flex-col justify-center items-center text-center">
          <div className="h-12 w-12 md:h-16 md:w-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-4">
            <Heart className="h-6 w-6 md:h-8 md:w-8 text-emerald-400" />
          </div>
          <h4 className="text-white font-bold mb-1">Nexal Pulse</h4>
          <p className="text-[10px] text-gray-500 uppercase tracking-widest mb-2">Trader Health Score</p>
          <span className="text-3xl md:text-4xl font-bold text-white">0</span>
        </div>
      </div>

      {/* Interactive Features Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <InteractiveCard><MarketAssistant /></InteractiveCard>
        <InteractiveCard><TradeIdeaGenerator /></InteractiveCard>
        <InteractiveCard><PortfolioCopilot /></InteractiveCard>
        <InteractiveCard><ScenarioSimulator /></InteractiveCard>
        <InteractiveCard><RiskGuard /></InteractiveCard>
        <InteractiveCard><PsychologyCopilot /></InteractiveCard>
      </div>

      {/* Activity Log Placeholder */}
      <section className="rounded-2xl border border-white/10 bg-black/20 backdrop-blur-md overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/5">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-gray-500/10 text-gray-400">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-bold text-white">Copilot Activity Log</h2>
          </div>
        </div>
        <div className="p-12 text-center">
          <AlertTriangle className="h-12 w-12 text-gray-600 mx-auto mb-4" />
          <h3 className="text-white font-medium mb-1">No Recent Activity</h3>
          <p className="text-sm text-gray-500">Inputs and simulations will appear here in the next update.</p>
        </div>
      </section>
    </div>
  );
}
