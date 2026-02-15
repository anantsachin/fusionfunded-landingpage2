// Supported symbols for Finnhub API (Free Tier)
export const SUPPORTED_SYMBOLS = {
  // Tech Stocks
  'AAPL': 'Apple Inc.',
  'MSFT': 'Microsoft Corporation',
  'GOOGL': 'Alphabet Inc.',
  'GOOG': 'Alphabet Inc. Class C',
  'AMZN': 'Amazon.com Inc.',
  'TSLA': 'Tesla Inc.',
  'META': 'Meta Platforms Inc.',
  'NVDA': 'NVIDIA Corporation',
  'NFLX': 'Netflix Inc.',
  'ADBE': 'Adobe Inc.',
  
  // Finance
  'JPM': 'JPMorgan Chase & Co.',
  'BAC': 'Bank of America Corporation',
  'WFC': 'Wells Fargo & Company',
  'GS': 'The Goldman Sachs Group Inc.',
  'MS': 'Morgan Stanley',
  
  // Healthcare
  'JNJ': 'Johnson & Johnson',
  'PFE': 'Pfizer Inc.',
  'UNH': 'UnitedHealth Group Incorporated',
  'ABT': 'Abbott Laboratories',
  
  // Consumer
  'WMT': 'Walmart Inc.',
  'HD': 'The Home Depot Inc.',
  'MCD': "McDonald's Corporation",
  'NKE': 'NIKE Inc.',
  'KO': 'The Coca-Cola Company',
  'PEP': 'PepsiCo Inc.',
  
  // Energy
  'XOM': 'Exxon Mobil Corporation',
  'CVX': 'Chevron Corporation',
  'COP': 'ConocoPhillips',
  
  // Industrial
  'BA': 'The Boeing Company',
  'CAT': 'Caterpillar Inc.',
  'GE': 'General Electric Company',
  
  // ETFs
  'SPY': 'SPDR S&P 500 ETF Trust',
  'QQQ': 'Invesco QQQ Trust',
  'IWM': 'iShares Russell 2000 ETF',
  'VTI': 'Vanguard Total Stock Market ETF',
  
  // Crypto (NOT supported on Finnhub free tier)
  // These return all zeros - use other APIs for crypto
  'BTC-USD': 'Bitcoin USD (Not Supported)',
  'ETH-USD': 'Ethereum USD (Not Supported)',
};

export const CRYPTO_ALTERNATIVES = {
  'BTC': 'Use Alpha Vantage API for crypto data',
  'ETH': 'Use Alpha Vantage API for crypto data',
  'SOL': 'Use Alpha Vantage API for crypto data',
  'ADA': 'Use Alpha Vantage API for crypto data',
};

export function getSymbolInfo(symbol: string): { name: string; supported: boolean; type: 'stock' | 'crypto' | 'unsupported' } {
  const upperSymbol = symbol.toUpperCase();
  
  if (SUPPORTED_SYMBOLS[upperSymbol as keyof typeof SUPPORTED_SYMBOLS]) {
    return {
      name: SUPPORTED_SYMBOLS[upperSymbol as keyof typeof SUPPORTED_SYMBOLS],
      supported: true,
      type: 'stock'
    };
  }
  
  if (upperSymbol.includes('BTC') || upperSymbol.includes('ETH') || 
      upperSymbol.includes('SOL') || upperSymbol.includes('ADA')) {
    return {
      name: CRYPTO_ALTERNATIVES[upperSymbol as keyof typeof CRYPTO_ALTERNATIVES] || 'Crypto not supported',
      supported: false,
      type: 'crypto'
    };
  }
  
  return {
    name: 'Unknown symbol',
    supported: false,
    type: 'unsupported'
  };
}
