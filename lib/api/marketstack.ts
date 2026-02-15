import axios from 'axios';

const MARKETSTACK_BASE_URL = 'https://api.marketstack.com/v1';
const MARKETSTACK_API_KEY = process.env.MARKETSTACK_API_KEY || '';

export interface MarketData {
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  adj_high: number;
  adj_low: number;
  adj_close: number;
  adj_open: number;
  adj_volume: number;
  split_factor: number;
  dividend: number;
  symbol: string;
  exchange: string;
  date: string;
}

export interface EndOfDayData {
  pagination: {
    limit: number;
    offset: number;
    count: number;
    total: number;
  };
  data: MarketData[];
}

export interface IntradayData {
  pagination: {
    limit: number;
    offset: number;
    count: number;
    total: number;
  };
  data: MarketData[];
}

export interface Ticker {
  name: string;
  symbol: string;
  has_intraday: boolean;
  has_eod: boolean;
  country: string;
  stock_exchange: {
    name: string;
    acronym: string;
    mic: string;
    country: string;
    country_code: string;
    city: string;
    website: string;
  };
}

export interface ScenarioResult {
  scenario: string;
  impact: number;
  impactPercentage: number;
  affectedSymbols: {
    symbol: string;
    currentPrice: number;
    estimatedPrice: number;
    impact: number;
    impactPercentage: number;
  }[];
  explanation: string;
  confidence: 'Low' | 'Medium' | 'High';
}

export class MarketstackService {
  private apiKey: string;

  constructor() {
    this.apiKey = MARKETSTACK_API_KEY;
  }

  async getEndOfDayData(symbols: string[], dateFrom?: string, dateTo?: string): Promise<EndOfDayData> {
    try {
      const params: Record<string, unknown> = {
        access_key: this.apiKey,
        symbols: symbols.join(',')
      };

      if (dateFrom) params.date_from = dateFrom;
      if (dateTo) params.date_to = dateTo;

      const response = await axios.get(`${MARKETSTACK_BASE_URL}/eod`, { params });
      return response.data;
    } catch (_error) {
      console.error('Error fetching end-of-day data:', _error);
      throw new Error('Failed to fetch end-of-day data');
    }
  }

  async getIntradayData(symbols: string[], interval: string = '1hour', dateFrom?: string, dateTo?: string): Promise<IntradayData> {
    try {
      const params: Record<string, unknown> = {
        access_key: this.apiKey,
        symbols: symbols.join(','),
        interval
      };

      if (dateFrom) params.date_from = dateFrom;
      if (dateTo) params.date_to = dateTo;

      const response = await axios.get(`${MARKETSTACK_BASE_URL}/intraday`, { params });
      return response.data;
    } catch (_error) {
      console.error('Error fetching intraday data:', _error);
      throw new Error('Failed to fetch intraday data');
    }
  }

  async getTickers(search?: string, exchange?: string): Promise<{ data: Ticker[] }> {
    try {
      const params: Record<string, unknown> = {
        access_key: this.apiKey
      };

      if (search) params.search = search;
      if (exchange) params.exchange = exchange;

      const response = await axios.get(`${MARKETSTACK_BASE_URL}/tickers`, { params });
      return response.data;
    } catch (_error) {
      console.error('Error fetching tickers:', _error);
      throw new Error('Failed to fetch tickers');
    }
  }

  async simulateScenario(scenario: string): Promise<ScenarioResult> {
    try {
      // Parse scenario to extract the type and magnitude
      let scenarioType = '';
      let magnitude = 0;

      if (scenario.toLowerCase().includes('oil') || scenario.toLowerCase().includes('crude')) {
        scenarioType = 'oil';
      } else if (scenario.toLowerCase().includes('interest') || scenario.toLowerCase().includes('rate')) {
        scenarioType = 'interest';
      } else if (scenario.toLowerCase().includes('inflation')) {
        scenarioType = 'inflation';
      } else {
        scenarioType = 'general';
      }

      // Extract percentage if present
      const percentMatch = scenario.match(/(\d+)%/);
      if (percentMatch) {
        magnitude = parseInt(percentMatch[1]);
      } else {
        magnitude = 10; // Default 10%
      }

      console.log(`Marketstack scenario: ${scenarioType}, magnitude: ${magnitude}%`);

      // Simulate impact based on scenario type and magnitude
      let impactPercentage = 0;
      let explanation = '';
      let confidence = 'Low';

      if (scenarioType === 'oil') {
        // Oil price increase typically negatively impacts most stocks
        impactPercentage = -magnitude * 0.5; // 50% of the oil price increase
        explanation = `A ${magnitude}% increase in oil prices would negatively impact most sectors due to higher energy costs and reduced consumer spending. Transportation and industrial companies would be most affected.`;
        confidence = magnitude > 15 ? 'High' : magnitude > 10 ? 'Medium' : 'Low';
      } else if (scenarioType === 'interest') {
        // Interest rate hikes typically negatively impact stocks
        impactPercentage = -magnitude * 0.3; // 30% of the rate increase
        explanation = `A ${magnitude}% increase in interest rates would increase borrowing costs and reduce corporate profitability. Growth stocks and high-debt companies would be most affected.`;
        confidence = magnitude > 5 ? 'High' : magnitude > 2 ? 'Medium' : 'Low';
      } else if (scenarioType === 'inflation') {
        // High inflation typically negatively impacts stocks
        impactPercentage = -magnitude * 0.4; // 40% of the inflation increase
        explanation = `A ${magnitude}% increase in inflation would erode purchasing power and pressure corporate margins. Consumer discretionary companies would be most affected.`;
        confidence = magnitude > 8 ? 'High' : magnitude > 4 ? 'Medium' : 'Low';
      } else {
        // General market shock
        impactPercentage = -magnitude * 0.2;
        explanation = `A general market shock of ${magnitude}% would cause broad-based selling pressure across all sectors. Risk assets would be most affected.`;
        confidence = 'Medium';
      }

      const result: ScenarioResult = {
        scenario,
        impact: 0,
        impactPercentage,
        affectedSymbols: [],
        explanation,
        confidence: confidence as 'Low' | 'Medium' | 'High'
      };

      console.log('Marketstack simulation result:', result);
      return result;
    } catch (_error) {
      console.error('Error simulating scenario:', _error);
      return {
        scenario,
        impact: 0,
        impactPercentage: 0,
        affectedSymbols: [],
        explanation: 'Unable to simulate scenario. Please try again later.',
        confidence: 'Low' as 'Low' | 'Medium' | 'High'
      };
    }
  }
}

export const marketstackService = new MarketstackService();
