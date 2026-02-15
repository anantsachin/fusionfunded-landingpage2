import axios from 'axios';

const ALPHA_VANTAGE_BASE_URL = 'https://www.alphavantage.co/query';
const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY || '';

export interface TechnicalIndicator {
  MetaData: {
    Symbol: string;
    Indicator: string;
    LastRefreshed: string;
    Interval: string;
    TimeZone: string;
  };
  TechnicalAnalysis: {
    [timestamp: string]: {
      [indicator: string]: string;
    };
  };
}

export interface QuoteData {
  'Global Quote': {
    '01. symbol': string;
    '02. open': string;
    '03. high': string;
    '04. low': string;
    '05. price': string;
    '06. volume': string;
    '07. latest trading day': string;
    '08. previous close': string;
    '09. change': string;
    '10. change percent': string;
  };
}

export interface TimeSeriesData {
  MetaData: {
    Information: string;
    Symbol: string;
    LastRefreshed: string;
    OutputSize: string;
    TimeZone: string;
  };
  TimeSeries: {
    [date: string]: {
      '1. open': string;
      '2. high': string;
      '3. low': string;
      '4. close': string;
      '5. volume': string;
    };
  };
}

export interface TradeIdea {
  entry: number;
  stopLoss: number;
  takeProfit: number;
  riskRewardRatio: number;
  confidence: 'Low' | 'Medium' | 'High';
  direction: 'Long' | 'Short';
  reasoning: string;
}

export class AlphaVantageService {
  private apiKey: string;

  constructor() {
    this.apiKey = ALPHA_VANTAGE_API_KEY;
  }

  async getQuote(symbol: string): Promise<QuoteData> {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'GLOBAL_QUOTE',
          symbol,
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching quote:', _error);
      throw new Error('Failed to fetch quote');
    }
  }

  async getTimeSeries(symbol: string, interval: string = '15min'): Promise<TimeSeriesData> {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'TIME_SERIES_INTRADAY',
          symbol,
          interval,
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching time series:', _error);
      throw new Error('Failed to fetch time series data');
    }
  }

  async getRSI(symbol: string, interval: string = '15min', timePeriod: number = 14): Promise<TechnicalIndicator> {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'RSI',
          symbol,
          interval,
          time_period: timePeriod,
          series_type: 'close',
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching RSI:', _error);
      throw new Error('Failed to fetch RSI data');
    }
  }

  async getMACD(symbol: string, interval: string = '15min'): Promise<TechnicalIndicator> {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'MACD',
          symbol,
          interval,
          series_type: 'close',
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching MACD:', _error);
      throw new Error('Failed to fetch MACD data');
    }
  }

  async generateTradeIdea(symbol: string): Promise<TradeIdea> {
    try {
      const [quoteData, rsiData, macdData] = await Promise.all([
        this.getQuote(symbol),
        this.getRSI(symbol),
        this.getMACD(symbol)
      ]);

      // Debug: Log the actual response
      console.log(`Alpha Vantage quote response for ${symbol}:`, quoteData);
      console.log(`Alpha Vantage RSI response for ${symbol}:`, rsiData);
      console.log(`Alpha Vantage MACD response for ${symbol}:`, macdData);

      // Alpha Vantage returns data with numbered keys like "01. symbol"
      const globalQuote = quoteData['Global Quote'];
      if (!globalQuote || !globalQuote['05. price']) {
        console.error(`Invalid quote data for ${symbol}:`, JSON.stringify(quoteData, null, 2));
        throw new Error('Invalid quote data received');
      }

      const quote = parseFloat(globalQuote['05. price']);
      // Note: change value from globalQuote['09. change'] is available but not currently used
      const changePercent = parseFloat(globalQuote['10. change percent'].replace('%', ''));

      // Get latest RSI value with error handling
      let latestRSI = 50; // Default neutral value
      if (rsiData && rsiData.TechnicalAnalysis) {
        const rsiEntries = Object.entries(rsiData.TechnicalAnalysis);
        if (rsiEntries.length > 0) {
          const firstRSI = rsiEntries[0][1];
          if (firstRSI && firstRSI['RSI']) {
            latestRSI = parseFloat(firstRSI['RSI']);
          }
        }
      }

      // Get latest MACD values with error handling
      let latestMACD = { macd: 0, signal: 0, histogram: 0 };
      if (macdData && macdData.TechnicalAnalysis) {
        const macdEntries = Object.entries(macdData.TechnicalAnalysis);
        if (macdEntries.length > 0) {
          const firstMACD = macdEntries[0][1];
          if (firstMACD) {
            latestMACD = {
              macd: parseFloat(firstMACD['MACD']) || 0,
              signal: parseFloat(firstMACD['MACD_Signal']) || 0,
              histogram: parseFloat(firstMACD['MACD_Hist']) || 0
            };
          }
        }
      }

      // Determine direction based on technical indicators
      let direction: 'Long' | 'Short' = 'Long';
      let confidence: 'Low' | 'Medium' | 'High' = 'Medium';
      let reasoning = '';

      if (latestRSI < 30 && latestMACD.histogram > 0) {
        direction = 'Long';
        confidence = 'High';
        reasoning = 'Oversold conditions with bullish MACD crossover';
      } else if (latestRSI > 70 && latestMACD.histogram < 0) {
        direction = 'Short';
        confidence = 'High';
        reasoning = 'Overbought conditions with bearish MACD crossover';
      } else if (latestRSI < 50 && changePercent < -2) {
        direction = 'Long';
        confidence = 'Medium';
        reasoning = 'Pullback in uptrend with RSI below 50';
      } else if (latestRSI > 50 && changePercent > 2) {
        direction = 'Short';
        confidence = 'Medium';
        reasoning = 'Rally extended with RSI above 50';
      } else {
        confidence = 'Low';
        reasoning = 'Mixed signals, wait for clearer setup';
      }

      // Calculate entry, stop loss, and take profit
      const entry = quote;
      let stopLoss: number;
      let takeProfit: number;

      if (direction === 'Long') {
        stopLoss = quote * 0.98; // 2% stop loss
        takeProfit = quote * 1.06; // 6% take profit
      } else {
        stopLoss = quote * 1.02; // 2% stop loss
        takeProfit = quote * 0.94; // 6% take profit
      }

      const riskRewardRatio = Math.abs(takeProfit - entry) / Math.abs(stopLoss - entry);

      return {
        entry: parseFloat(entry.toFixed(2)),
        stopLoss: parseFloat(stopLoss.toFixed(2)),
        takeProfit: parseFloat(takeProfit.toFixed(2)),
        riskRewardRatio: parseFloat(riskRewardRatio.toFixed(2)),
        confidence,
        direction,
        reasoning
      };
    } catch (_error) {
      console.error('Error generating trade idea:', _error);
      throw new Error('Failed to generate trade idea');
    }
  }
}

export const alphaVantageService = new AlphaVantageService();
