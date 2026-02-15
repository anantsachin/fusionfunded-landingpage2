'use client';

import React, { useEffect, useState } from 'react';
import { RefreshCw, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { motion } from 'framer-motion';

interface IndiceData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  timestamp: string;
}

interface IndicesResponse {
  indices: IndiceData[];
  timestamp: string;
}

export default function MarketTickerBar() {
  const [indices, setIndices] = useState<IndiceData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIndices = async () => {
    try {
      const response = await fetch('/api/market/indices');
      
      if (!response.ok) {
        throw new Error('Failed to fetch market indices');
      }

      const data: IndicesResponse = await response.json();
      setIndices(data.indices);
      setError(null);
    } catch (err) {
      console.error('Error fetching indices:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchIndices();
    const interval = setInterval(fetchIndices, 300000); // 5 mins
    return () => clearInterval(interval);
  }, []);

  // Duplicate data for seamless infinite scroll
  const tickerItems = indices.length > 0 ? [...indices, ...indices] : [];

  if (error && indices.length === 0) return null;

  return (
    <div className="relative z-20 w-full overflow-hidden border-b border-white/10 bg-black/40 backdrop-blur-md">
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40 z-10 pointer-events-none" />
      
      <div className="flex items-center py-2.5 overflow-hidden">
        {isLoading && indices.length === 0 ? (
          <div className="flex w-full items-center justify-center gap-2 text-xs text-gray-400">
            <RefreshCw className="h-3 w-3 animate-spin" />
            <span>Loading market data...</span>
          </div>
        ) : (
          <div className="flex w-full overflow-hidden">
            <motion.div 
              className="flex items-center gap-8 whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: indices.length * 4, // Adjust speed based on number of items
                  ease: "linear",
                },
              }}
              style={{ width: "max-content" }}
            >
              {tickerItems.map((indice, idx) => (
                <div key={`${indice.symbol}-${idx}`} className="flex items-center gap-3 group cursor-default">
                  <span className="text-xs font-bold text-gray-400 group-hover:text-white transition-colors">
                    {indice.name}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-white font-mono">
                      {indice.price.toLocaleString('en-US', {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                    <div className={`flex items-center gap-0.5 text-xs font-medium px-1.5 py-0.5 rounded ${
                      indice.changePercent > 0 
                        ? 'bg-green-500/10 text-green-400' 
                        : indice.changePercent < 0 
                          ? 'bg-red-500/10 text-red-400' 
                          : 'bg-gray-500/10 text-gray-400'
                    }`}>
                      {indice.changePercent > 0 ? (
                        <TrendingUp className="h-3 w-3" />
                      ) : indice.changePercent < 0 ? (
                        <TrendingDown className="h-3 w-3" />
                      ) : (
                        <Minus className="h-3 w-3" />
                      )}
                      <span>{Math.abs(indice.changePercent).toFixed(2)}%</span>
                    </div>
                  </div>
                  <div className="h-3 w-[1px] bg-white/10 ml-4" />
                </div>
              ))}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
