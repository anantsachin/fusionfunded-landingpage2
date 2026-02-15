// Sample API responses for testing and development

export const sampleData = {
  // Alpha Vantage Sample Data
  alphaVantage: {
    quote: {
      "Global Quote": {
        "01. symbol": "AAPL",
        "02. open": "263.2000",
        "03. high": "263.6800",
        "04. low": "259.8100",
        "05. price": "260.3300",
        "06. volume": "48309804",
        "07. latest trading day": "2026-01-07",
        "08. previous close": "262.3600",
        "09. change": "-2.0300",
        "10. change percent": "-0.7737%"
      }
    },
    rsi: {
      "Meta Data": {
        "1: Symbol": "AAPL",
        "2: Indicator": "Relative Strength Index (RSI)",
        "3: Last Refreshed": "2026-01-07 16:00:00",
        "4: Interval": "15min",
        "5: Time Period": 14,
        "6: Series Type": "close",
        "7: Time Zone": "US/Eastern"
      },
      "Technical Analysis: RSI": {
        "2026-01-07 15:45": {
          "RSI": "45.23"
        },
        "2026-01-07 15:30": {
          "RSI": "44.87"
        }
      }
    },
    macd: {
      "Meta Data": {
        "1: Symbol": "AAPL",
        "2: Indicator": "Moving Average Convergence Divergence (MACD)",
        "3: Last Refreshed": "2026-01-07 16:00:00",
        "4: Interval": "15min",
        "5: Time Period": 14,
        "6: Series Type": "close",
        "7: Fast Period": 12,
        "8: Slow Period": 26,
        "9: Signal Period": 9,
        "10: Time Zone": "US/Eastern"
      },
      "Technical Analysis: MACD": {
        "2026-01-07 15:45": {
          "MACD": "-0.234",
          "MACD_Signal": "-0.187",
          "MACD_Hist": "-0.047"
        }
      }
    }
  },

  // Finnhub Sample Data
  finnhub: {
    quote: {
      current: 260.33,
      change: -2.03,
      percentChange: -0.77,
      high: 263.68,
      low: 259.81,
      open: 263.20,
      previousClose: 262.36
    },
    news: [
      {
        category: "general",
        datetime: 1704662400,
        headline: "Apple announces new AI features for iPhone",
        id: 12345,
        image: "https://example.com/image.jpg",
        related: "AAPL,Tech",
        source: "TechCrunch",
        summary: "Apple reveals groundbreaking AI integration...",
        url: "https://techcrunch.com/apple-ai"
      }
    ]
  },

  // Financial Modeling Prep Sample Data
  financialModelingPrep: {
    profile: [
      {
        symbol: "AAPL",
        companyName: "Apple Inc.",
        price: 260.33,
        changesPercentage: -0.77,
        change: -2.03,
        dayLow: 259.81,
        dayHigh: 263.68,
        yearHigh: 199.62,
        yearLow: 164.08,
        marketCap: 4043000000000,
        priceAvg50: 195.23,
        priceAvg200: 182.45,
        exchange: "NASDAQ",
        volume: 48309804,
        avgVolume: 57225000,
        open: 263.20,
        previousClose: 262.36,
        eps: 6.13,
        pe: 42.45
      }
    ],
    portfolio: {
      riskScore: 65,
      diversificationScore: 78.5,
      portfolioHealth: "Good",
      recommendations: [
        "Consider adding more international exposure",
        "Tech sector concentration is high",
        "Rebalance quarterly for optimal performance"
      ],
      totalValue: 100000,
      expectedReturn: 8.5,
      volatility: 15.2
    }
  },

  // Marketstack Sample Data
  marketstack: {
    eod: {
      data: [
        {
          open: 263.20,
          high: 263.68,
          low: 259.81,
          close: 260.33,
          volume: 48309804,
          adj_high: 263.68,
          adj_low: 259.81,
          adj_close: 260.33,
          adj_open: 263.20,
          adj_volume: 48309804,
          symbol: "AAPL",
          exchange: "NASDAQ",
          date: "2026-01-07T00:00:00+0000"
        }
      ]
    },
    scenario: {
      impactPercentage: -5.2,
      explanation: "A 10% increase in oil prices would negatively impact tech stocks due to increased operational costs and reduced consumer spending.",
      confidence: "Medium"
    }
  },

  // Twelve Data Sample Data
  twelveData: {
    quote: {
      symbol: "AAPL",
      name: "Apple Inc.",
      exchange: "NASDAQ",
      mic_code: "XNAS",
      currency: "USD",
      datetime: "2026-01-07 16:00:00",
      open: "263.20",
      high: "263.68",
      low: "259.81",
      close: "260.33",
      volume: "48309804",
      previous_close: "262.36",
      change: "-2.03",
      percentage: "-0.77%",
      average_volume: "57225000",
      is_market_open: true,
      fifty_two_week: {
        low: "164.08",
        high: "199.62"
      }
    },
    risk: {
      riskLevel: "Medium",
      riskScore: 65,
      leverage: 2.5,
      positionSize: 10000,
      warnings: [
        "Position size exceeds 5% of portfolio",
        "Leverage increases risk exposure"
      ],
      recommendations: [
        "Consider reducing position size",
        "Set tighter stop losses",
        "Monitor market volatility closely"
      ]
    }
  },

  // OpenRouter Sample Data
  openRouter: {
    chat: {
      id: "chat-123",
      choices: [
        {
          index: 0,
          message: {
            role: "assistant",
            content: "Based on current market conditions, AAPL appears to be in a consolidation phase. The stock is trading below its 50-day moving average, suggesting some short-term bearish sentiment. However, strong fundamentals support a long-term bullish outlook."
          },
          finish_reason: "stop"
        }
      ],
      created: 1704662400,
      model: "meta-llama/llama-3.2-3b-instruct:free"
    },
    psychology: {
      discipline: "Remember that successful trading is about consistency, not perfection. Stick to your trading plan and avoid emotional decisions during market volatility.",
      coaching: "It's normal to feel anxious during market downturns. Focus on your long-term strategy and remember that volatility creates opportunities for patient investors."
    }
  }
};

// Helper function to get sample data for testing
export function getSampleData(api: string, endpoint: string) {
  const data = sampleData as Record<string, Record<string, unknown>>;
  return data[api]?.[endpoint] || null;
}
