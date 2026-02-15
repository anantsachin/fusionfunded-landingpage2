import axios from 'axios';

const TWELVE_DATA_BASE_URL = 'https://api.twelvedata.com';
const TWELVE_DATA_API_KEY = process.env.TWELVE_DATA_API_KEY || '';

export interface Quote {
  symbol: string;
  name: string;
  exchange: string;
  mic_code: string;
  currency: string;
  datetime: string;
  open: string;
  high: string;
  low: string;
  close: string;
  previous_close: string;
  change: string;
  percent_change: string;
  average_volume: string;
  market_cap: string;
  fifty_two_week_high: string;
  fifty_two_week_low: string;
  ytd_change: string;
}

export interface TechnicalIndicator {
  values: {
    datetime: string;
    [indicator: string]: string;
  }[];
  symbol: string;
  name: string;
  interval: string;
  technical_indicator: string;
  currency: string;
  exchange: string;
  mic_code: string;
}

export interface TimeSeries {
  values: {
    datetime: string;
    open: string;
    high: string;
    low: string;
    close: string;
    volume: string;
  }[];
  symbol: string;
  interval: string;
  currency: string;
  exchange: string;
  mic_code: string;
  type: string;
}

export interface RiskAssessment {
  riskLevel: 'Low' | 'Medium' | 'High' | 'Very High';
  riskScore: number;
  leverage: number;
  positionSize: number;
  stopLoss: number;
  potentialLoss: number;
  riskRewardRatio: number;
  warnings: string[];
  recommendations: string[];
  volatility: number;
  volumeAnalysis: string;
  marketCondition: 'Bullish' | 'Bearish' | 'Sideways' | 'Volatile';
}

export class TwelveDataService {
  private apiKey: string;

  constructor() {
    this.apiKey = TWELVE_DATA_API_KEY;
  }

  async getQuote(symbol: string): Promise<Quote> {
    try {
      const response = await axios.get(`${TWELVE_DATA_BASE_URL}/quote`, {
        params: {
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

  async getTimeSeries(symbol: string, interval: string = '1min', outputsize: number = 30): Promise<TimeSeries> {
    try {
      const response = await axios.get(`${TWELVE_DATA_BASE_URL}/time_series`, {
        params: {
          symbol,
          interval,
          outputsize,
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching time series:', _error);
      throw new Error('Failed to fetch time series');
    }
  }

  async getTechnicalIndicator(
    symbol: string,
    indicator: string,
    interval: string = '1min',
    time_period?: number
  ): Promise<TechnicalIndicator> {
    try {
      const params: Record<string, unknown> = {
        symbol,
        interval,
        apikey: this.apiKey
      };

      if (time_period) {
        params.time_period = time_period;
      }

      const response = await axios.get(`${TWELVE_DATA_BASE_URL}/${indicator}`, { params });
      return response.data;
    } catch (_error) {
      console.error(`Error fetching ${indicator}:`, _error);
      throw new Error(`Failed to fetch ${indicator}`);
    }
  }

  async getRealTimePrice(symbol: string): Promise<number> {
    try {
      const quote = await this.getQuote(symbol);
      return parseFloat(quote.close);
    } catch (_error) {
      console.error('Error fetching real-time price:', _error);
      throw new Error('Failed to fetch real-time price');
    }
  }

  async getVolatility(symbol: string, period: number = 20): Promise<number> {
    try {
      const timeSeries = await this.getTimeSeries(symbol, '1day', period + 1);
      const prices = timeSeries.values.map(v => parseFloat(v.close));

      if (prices.length < 2) return 0;

      // Calculate daily returns
      const returns = [];
      for (let i = 1; i < prices.length; i++) {
        returns.push((prices[i] - prices[i - 1]) / prices[i - 1]);
      }

      // Calculate standard deviation
      const mean = returns.reduce((sum, r) => sum + r, 0) / returns.length;
      const variance = returns.reduce((sum, r) => sum + Math.pow(r - mean, 2), 0) / returns.length;
      const dailyVolatility = Math.sqrt(variance);

      // Annualize volatility (assuming 252 trading days)
      return dailyVolatility * Math.sqrt(252) * 100;
    } catch (_error) {
      console.error('Error calculating volatility:', _error);
      return 0;
    }
  }

  async getVolume(symbol: string): Promise<number> {
    try {
      const timeSeries = await this.getTimeSeries(symbol, '1min', 1);
      if (timeSeries.values.length > 0) {
        return parseFloat(timeSeries.values[0].volume);
      }
      return 0;
    } catch (_error) {
      console.error('Error fetching volume:', _error);
      return 0;
    }
  }

  async assessRisk(tradeDescription: string): Promise<RiskAssessment> {
    try {
      // Parse trade description to extract key information
      const symbolMatch = tradeDescription.match(/\b([A-Z]{1,5})\b/);
      const leverageMatch = tradeDescription.match(/(\d+)x/i);
      const directionMatch = tradeDescription.toLowerCase().match(/long|short|buy|sell/);

      const symbol = symbolMatch ? symbolMatch[1] : 'AAPL';
      const leverage = leverageMatch ? parseFloat(leverageMatch[1]) : 1;
      const direction = directionMatch ? directionMatch[0] : 'long';

      // Get market data
      const [quote, volatility, volume] = await Promise.all([
        this.getQuote(symbol),
        this.getVolatility(symbol),
        this.getVolume(symbol)
      ]);

      const currentPrice = parseFloat(quote.close);
      const dailyChange = parseFloat(quote.percent_change);

      // Calculate position size (assuming $10,000 account)
      const accountSize = 10000;
      const positionSize = Math.min(accountSize * leverage, accountSize);

      // Calculate potential loss (2% of account as default stop loss)
      const stopLossPercent = 0.02;
      const stopLossPrice = direction === 'long' ?
        currentPrice * (1 - stopLossPercent) :
        currentPrice * (1 + stopLossPercent);

      const potentialLoss = Math.abs(currentPrice - stopLossPrice) * (positionSize / currentPrice);

      // Risk scoring based on multiple factors
      let riskScore = 0;
      const warnings: string[] = [];
      const recommendations: string[] = [];

      // Leverage risk
      if (leverage > 5) {
        riskScore += 30;
        warnings.push('Very high leverage detected - consider reducing position size');
      } else if (leverage > 3) {
        riskScore += 20;
        warnings.push('High leverage - be cautious with position sizing');
      } else if (leverage > 2) {
        riskScore += 10;
      }

      // Volatility risk
      if (volatility > 50) {
        riskScore += 25;
        warnings.push('High volatility - expect large price swings');
      } else if (volatility > 30) {
        riskScore += 15;
      } else if (volatility > 20) {
        riskScore += 10;
      }

      // Recent price movement risk
      if (Math.abs(dailyChange) > 5) {
        riskScore += 15;
        warnings.push('Large recent price movement - trend may be exhausted');
      } else if (Math.abs(dailyChange) > 3) {
        riskScore += 10;
      }

      // Volume risk
      if (volume < 100000) {
        riskScore += 10;
        warnings.push('Low volume - liquidity risk present');
      }

      // Position size risk
      const positionRisk = (potentialLoss / accountSize) * 100;
      if (positionRisk > 5) {
        riskScore += 20;
        warnings.push('Position size too large - risk exceeds 5% of account');
      } else if (positionRisk > 3) {
        riskScore += 10;
      }

      // Determine risk level
      let riskLevel: 'Low' | 'Medium' | 'High' | 'Very High' = 'Low';
      if (riskScore > 70) {
        riskLevel = 'Very High';
      } else if (riskScore > 50) {
        riskLevel = 'High';
      } else if (riskScore > 25) {
        riskLevel = 'Medium';
      }

      // Market condition analysis
      let marketCondition: 'Bullish' | 'Bearish' | 'Sideways' | 'Volatile' = 'Sideways';
      if (Math.abs(dailyChange) > 3) {
        marketCondition = dailyChange > 0 ? 'Bullish' : 'Bearish';
      }
      if (volatility > 40) {
        marketCondition = 'Volatile';
      }

      // Generate recommendations
      if (leverage > 3) {
        recommendations.push('Consider reducing leverage to 2x or less');
      }
      if (positionRisk > 2) {
        recommendations.push('Reduce position size to limit risk to 2% of account');
      }
      if (volatility > 30) {
        recommendations.push('Consider waiting for volatility to decrease before entering');
      }
      if (warnings.length === 0) {
        recommendations.push('Trade setup appears reasonable with current parameters');
      }

      // Calculate risk-reward ratio (assuming 3:1 target)
      const riskRewardRatio = 3.0;

      return {
        riskLevel,
        riskScore: Math.min(riskScore, 100),
        leverage,
        positionSize,
        stopLoss: stopLossPercent * 100,
        potentialLoss,
        riskRewardRatio,
        warnings,
        recommendations,
        volatility,
        volumeAnalysis: volume > 1000000 ? 'High' : volume > 100000 ? 'Moderate' : 'Low',
        marketCondition
      };
    } catch (_error) {
      console.error('Error assessing risk:', _error);
      throw new Error('Failed to assess risk');
    }
  }
}

export const twelveDataService = new TwelveDataService();
