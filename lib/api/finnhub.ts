import axios from 'axios';

const FINNHUB_BASE_URL = 'https://finnhub.io/api/v1';
const FINNHUB_API_KEY = process.env.FINNHUB_API_KEY || '';

export interface MarketNews {
  category: string;
  datetime: number;
  headline: string;
  id: number;
  image: string;
  related: string;
  source: string;
  summary: string;
  url: string;
}

export interface CompanyProfile {
  country: string;
  currency: string;
  exchange: string;
  ipo: string;
  marketCapitalization: number;
  name: string;
  phone: string;
  shareOutstanding: number;
  ticker: string;
  weburl: string;
  logo: string;
  finnhubIndustry: string;
}

export interface Quote {
  current: number;
  change: number;
  percentChange: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
}

export interface MarketSentiment {
  buzz: {
    buzz: number;
    weeklyAverage: number;
    articlesInLastWeek: number;
  };
  sentiment: {
    bullish: number;
    bearish: number;
  };
}

export class FinnhubService {
  private apiKey: string;

  constructor() {
    this.apiKey = FINNHUB_API_KEY;
  }

  async getMarketNews(category: string = 'general', minId: number = 0): Promise<MarketNews[]> {
    try {
      const response = await axios.get(`${FINNHUB_BASE_URL}/news`, {
        params: {
          category,
          id: minId,
          token: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching market news:', _error);
      throw new Error('Failed to fetch market news');
    }
  }

  async getCompanyProfile(symbol: string): Promise<CompanyProfile> {
    try {
      const response = await axios.get(`${FINNHUB_BASE_URL}/stock/profile2`, {
        params: {
          symbol,
          token: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching company profile:', _error);
      throw new Error('Failed to fetch company profile');
    }
  }

  async getQuote(symbol: string): Promise<Quote> {
    try {
      const response = await axios.get(`${FINNHUB_BASE_URL}/quote`, {
        params: {
          symbol,
          token: this.apiKey
        }
      });

      const data = response.data;

      // Check if we got valid data
      if (!data.c || data.c === 0) {
        console.warn(`No valid quote data for ${symbol}`);
      }

      return {
        current: data.c,
        change: data.d,
        percentChange: data.dp,
        high: data.h,
        low: data.l,
        open: data.o,
        previousClose: data.pc
      };
    } catch (_error) {
      console.error('Error fetching quote:', _error);
      throw new Error('Failed to fetch quote');
    }
  }

  async getMarketSentiment(symbol: string): Promise<MarketSentiment> {
    try {
      const response = await axios.get(`${FINNHUB_BASE_URL}/news-sentiment`, {
        params: {
          symbol,
          token: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching market sentiment:', _error);
      throw new Error('Failed to fetch market sentiment');
    }
  }

  async explainMarketMove(symbol: string): Promise<string> {
    try {
      const [quote, news] = await Promise.all([
        this.getQuote(symbol),
        this.getMarketNews().catch(() => [])
      ]);

      let explanation = `Based on current market data, ${symbol} is trading at $${quote.current.toFixed(2)}`;

      if (quote.change !== 0) {
        const changeDirection = quote.change > 0 ? 'up' : 'down';
        explanation += `, ${changeDirection} ${Math.abs(quote.change).toFixed(2)} (${Math.abs(quote.percentChange).toFixed(2)}%) from previous close`;
      }

      explanation += `. The stock has ranged between $${quote.low.toFixed(2)} and $${quote.high.toFixed(2)} today.`;

      if (news && news.length > 0) {
        const recentNews = news.slice(0, 2);
        explanation += ' Recent news includes: ' + recentNews.map(n => n.headline).join('; ');
      }

      return explanation;
    } catch (_error) {
      console.error('Error explaining market move:', _error);
      return 'Unable to fetch market data at the moment. Please try again later.';
    }
  }
}

export const finnhubService = new FinnhubService();
