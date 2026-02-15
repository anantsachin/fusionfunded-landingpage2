import axios from 'axios';

const FMP_BASE_URL = 'https://financialmodelingprep.com/api/v3';
const FMP_API_KEY = process.env.FMP_API_KEY || '';

export interface StockProfile {
  symbol: string;
  companyName: string;
  price: number;
  changesPercentage: number;
  change: number;
  dayLow: number;
  dayHigh: number;
  yearHigh: number;
  yearLow: number;
  marketCap: number;
  priceAvg50: number;
  priceAvg200: number;
  exchange: string;
  volume: number;
  avgVolume: number;
  open: number;
  previousClose: number;
  eps: number;
  pe: number;
  earningsAnnouncement: string;
  sharesOutstanding: number;
  timestamp: number;
}

export interface IncomeStatement {
  date: string;
  revenue: number;
  grossProfit: number;
  grossProfitRatio: number;
  costOfRevenue: number;
  operatingIncome: number;
  operatingExpense: number;
  operatingIncomeRatio: number;
  netIncome: number;
  netIncomeRatio: number;
  researchAndDevelopmentExpenses: number;
  [key: string]: unknown;
}

export interface BalanceSheet {
  date: string;
  totalAssets: number;
  totalCurrentAssets: number;
  totalNonCurrentAssets: number;
  totalLiabilities: number;
  totalCurrentLiabilities: number;
  totalNonCurrentLiabilities: number;
  totalEquity: number;
  cashAndCashEquivalents: number;
  shortTermInvestments: number;
  [key: string]: unknown;
}

export interface CashFlowStatement {
  date: string;
  netIncome: number;
  depreciation: number;
  changeInReceivables: number;
  changeInInventory: number;
  cashFromOperatingActivities: number;
  cashFromInvestingActivities: number;
  cashFromFinancingActivities: number;
  netChangeInCash: number;
  [key: string]: unknown;
}

export interface KeyMetrics {
  date: string;
  revenuePerShare: number;
  netIncomePerShare: number;
  operatingCashFlowPerShare: number;
  freeCashFlowPerShare: number;
  cashPerShare: number;
  bookValuePerShare: number;
  tangibleBookValuePerShare: number;
  shareholdersEquityPerShare: number;
  interestDebtPerShare: number;
  marketCapPerShare: number;
  avgDividendYield: number;
  dividendYield: number;
  dividendYieldPercentage: number;
  peRatio: number;
  pegRatio: number;
  [key: string]: unknown;
}

export interface PortfolioAnalysis {
  riskScore: number;
  diversificationScore: number;
  sectorAllocation: { [sector: string]: number };
  geographicAllocation: { [country: string]: number };
  portfolioHealth: 'Poor' | 'Fair' | 'Good' | 'Excellent';
  recommendations: string[];
  totalValue: number;
  expectedReturn: number;
  volatility: number;
}

export class FinancialModelingPrepService {
  private apiKey: string;

  constructor() {
    this.apiKey = FMP_API_KEY;
  }

  async getStockProfile(symbol: string): Promise<StockProfile> {
    try {
      const response = await axios.get(`${FMP_BASE_URL}/profile/${symbol}`, {
        params: {
          apikey: this.apiKey
        }
      });
      return response.data[0];
    } catch (_error) {
      console.error('Error fetching data:', _error);
      throw new Error('Failed to fetch stock profile');
    }
  }

  async getIncomeStatement(symbol: string, period: string = 'annual'): Promise<IncomeStatement[]> {
    try {
      const response = await axios.get(`${FMP_BASE_URL}/income-statement/${symbol}`, {
        params: {
          period,
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching income statement:', _error);
      throw new Error('Failed to fetch income statement');
    }
  }

  async getBalanceSheet(symbol: string, period: string = 'annual'): Promise<BalanceSheet[]> {
    try {
      const response = await axios.get(`${FMP_BASE_URL}/balance-sheet-statement/${symbol}`, {
        params: {
          period,
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching balance sheet:', _error);
      throw new Error('Failed to fetch balance sheet');
    }
  }

  async getCashFlowStatement(symbol: string, period: string = 'annual'): Promise<CashFlowStatement[]> {
    try {
      const response = await axios.get(`${FMP_BASE_URL}/cash-flow-statement/${symbol}`, {
        params: {
          period,
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching cash flow statement:', _error);
      throw new Error('Failed to fetch cash flow statement');
    }
  }

  async getKeyMetrics(symbol: string, period: string = 'annual'): Promise<KeyMetrics[]> {
    try {
      const response = await axios.get(`${FMP_BASE_URL}/key-metrics/${symbol}`, {
        params: {
          period,
          apikey: this.apiKey
        }
      });
      return response.data;
    } catch (_error) {
      console.error('Error fetching key metrics:', _error);
      throw new Error('Failed to fetch key metrics');
    }
  }

  async analyzePortfolio(symbols: string[]): Promise<PortfolioAnalysis> {
    try {
      const stockProfiles = await Promise.all(
        symbols.map(symbol => this.getStockProfile(symbol))
      );

      let totalValue = 0;
      let totalRisk = 0;
      const sectorAllocation: { [sector: string]: number } = {};
      const geographicAllocation: { [country: string]: number } = {};
      const peRatios: number[] = [];
      const marketCaps: number[] = [];

      for (const stock of stockProfiles) {
        const value = stock.marketCap || 0;
        totalValue += value;

        // Risk calculation based on volatility and P/E ratio
        const volatility = Math.abs(stock.changesPercentage) || 0;
        const riskFactor = volatility / 100;
        totalRisk += value * riskFactor;

        // Sector allocation (simplified - in real app would use sector data)
        const sector = stock.exchange || 'Unknown';
        sectorAllocation[sector] = (sectorAllocation[sector] || 0) + value;

        // Geographic allocation (simplified)
        const country = 'US'; // Default to US, would need real data
        geographicAllocation[country] = (geographicAllocation[country] || 0) + value;

        // Collect metrics for analysis
        if (stock.pe) peRatios.push(stock.pe);
        if (stock.marketCap) marketCaps.push(stock.marketCap);
      }

      // Calculate diversification score based on concentration
      const maxSectorConcentration = Math.max(...Object.values(sectorAllocation)) / totalValue;
      const diversificationScore = Math.max(0, 1 - maxSectorConcentration) * 100;

      // Calculate portfolio risk score
      const riskScore = (totalRisk / totalValue) * 100;

      // Determine portfolio health
      let portfolioHealth: 'Poor' | 'Fair' | 'Good' | 'Excellent' = 'Fair';
      if (diversificationScore > 70 && riskScore < 15) {
        portfolioHealth = 'Excellent';
      } else if (diversificationScore > 50 && riskScore < 25) {
        portfolioHealth = 'Good';
      } else if (diversificationScore > 30 && riskScore < 35) {
        portfolioHealth = 'Fair';
      } else {
        portfolioHealth = 'Poor';
      }

      // Generate recommendations
      const recommendations: string[] = [];
      if (maxSectorConcentration > 0.4) {
        recommendations.push('Consider diversifying across different sectors to reduce concentration risk');
      }
      if (riskScore > 30) {
        recommendations.push('Portfolio risk is high. Consider adding more stable assets');
      }
      if (peRatios.length > 0 && peRatios.reduce((a, b) => a + b, 0) / peRatios.length > 25) {
        recommendations.push('Average P/E ratio is high. Consider adding value stocks');
      }
      if (symbols.length < 5) {
        recommendations.push('Consider adding more stocks to improve diversification');
      }

      // Calculate expected return and volatility (simplified)
      const expectedReturn = stockProfiles.reduce((sum, stock) => sum + (stock.changesPercentage || 0), 0) / stockProfiles.length;
      const volatility = Math.sqrt(stockProfiles.reduce((sum, stock) => sum + Math.pow(stock.changesPercentage || 0, 2), 0) / stockProfiles.length);

      return {
        riskScore: parseFloat(riskScore.toFixed(2)),
        diversificationScore: parseFloat(diversificationScore.toFixed(2)),
        sectorAllocation: Object.fromEntries(
          Object.entries(sectorAllocation).map(([k, v]) => [k, parseFloat(((v / totalValue) * 100).toFixed(2))])
        ),
        geographicAllocation: Object.fromEntries(
          Object.entries(geographicAllocation).map(([k, v]) => [k, parseFloat(((v / totalValue) * 100).toFixed(2))])
        ),
        portfolioHealth,
        recommendations,
        totalValue,
        expectedReturn: parseFloat(expectedReturn.toFixed(2)),
        volatility: parseFloat(volatility.toFixed(2))
      };
    } catch (_error) {
      console.error('Error analyzing portfolio:', _error);
      throw new Error('Failed to analyze portfolio');
    }
  }
}

export const financialModelingPrepService = new FinancialModelingPrepService();
