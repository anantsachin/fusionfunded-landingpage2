import axios from "axios";
import { isRecord, getArrayProp } from "./utils";

const ALPHA_VANTAGE_API_KEY = process.env.ALPHA_VANTAGE_API_KEY;
const BASE_URL = "https://www.alphavantage.co/query";

type AlphaVantageFunction =
  | "OVERVIEW"
  | "INCOME_STATEMENT"
  | "BALANCE_SHEET"
  | "CASH_FLOW"
  | "EARNINGS"
  | "NEWS_SENTIMENT";

type AlphaVantageEndpoint = {
  function: AlphaVantageFunction;
  key: string;
  params?: Record<string, string | number>;
};

type FetchCompanyDataOptions = {
  functions?: AlphaVantageFunction[];
  parallel?: boolean;
  cacheTtlMs?: number;
};

type CacheEntry<T> = {
  expiresAt: number;
  value: T;
};

type CompanyData = {
  companyInfo: {
    name: string | null;
    symbol: string;
    sector: string | null;
    industry: string | null;
    description: string | null;
    currency: string | null;
    country: string | null;
  };
  valuationMetrics: {
    peRatio: number | null;
    pegRatio: number | null;
    priceToBook: number | null;
    priceToSales: number | null;
    forwardPE: number | null;
    trailingPE: number | null;
    dividendYield: number | null;
    marketCap: number | null;
  };
  profitability: {
    profitMargin: number | null;
    operatingMargin: number | null;
    returnOnAssets: number | null;
    returnOnEquity: number | null;
    grossProfitTTM: number | null;
    eps: number | null;
  };
  growthRates: {
    quarterlyRevenueGrowthYOY: number | null;
    quarterlyEarningsGrowthYOY: number | null;
  };
  financialHealth: {
    currentRatio: number | null;
    debtToEquity: number | null;
    totalDebt: number | null;
    totalCash: number | null;
  };
  recentQuarters: {
    income: Array<{ date: string; revenue: number | null; netIncome: number | null; grossProfit: number | null }>;
    balance: Array<{ date: string; totalAssets: number | null; totalLiabilities: number | null; totalEquity: number | null }>;
    cashflow: Array<{ date: string; operatingCashflow: number | null; capitalExpenditures: number | null; freeCashFlow: number | null }>;
  };
  earningsHistory: Array<{
    date: string;
    reportedDate: string;
    reportedEPS: number | null;
    estimatedEPS: number | null;
    surprise: number | null;
    surprisePercentage: number | null;
  }>;
  news: Array<{
    title: string;
    url: string;
    timePublished: string;
    summary: string;
    source: string;
    sentimentScore: number;
    sentimentLabel: string;
  }>;
};

const companyDataCache = new Map<string, CacheEntry<CompanyData>>();
const inFlightCompanyData = new Map<string, Promise<CompanyData>>();

// Types for Alpha Vantage Responses
interface CompanyOverview {
  Symbol: string;
  AssetType: string;
  Name: string;
  Description: string;
  CIK: string;
  Exchange: string;
  Currency: string;
  Country: string;
  Sector: string;
  Industry: string;
  Address: string;
  FiscalYearEnd: string;
  LatestQuarter: string;
  MarketCapitalization: string;
  EBITDA: string;
  PERatio: string;
  PEGRatio: string;
  BookValue: string;
  DividendPerShare: string;
  DividendYield: string;
  EPS: string;
  RevenuePerShareTTM: string;
  ProfitMargin: string;
  OperatingMarginTTM: string;
  ReturnOnAssetsTTM: string;
  ReturnOnEquityTTM: string;
  RevenueTTM: string;
  GrossProfitTTM: string;
  DilutedEPSTTM: string;
  QuarterlyEarningsGrowthYOY: string;
  QuarterlyRevenueGrowthYOY: string;
  AnalystTargetPrice: string;
  TrailingPE: string;
  ForwardPE: string;
  PriceToSalesRatioTTM: string;
  PriceToBookRatio: string;
  EVToRevenue: string;
  EVToEBITDA: string;
  Beta: string;
  WeekHigh: string;
  WeekLow52: string;
  DayMovingAverage50: string;
  DayMovingAverage200: string;
  SharesOutstanding: string;
  DividendDate: string;
  ExDividendDate: string;
}

interface IncomeStatement {
  fiscalDateEnding: string;
  reportedCurrency: string;
  grossProfit: string;
  totalRevenue: string;
  costOfRevenue: string;
  costofGoodsAndServicesSold: string;
  operatingIncome: string;
  sellingGeneralAndAdministrative: string;
  researchAndDevelopment: string;
  operatingExpenses: string;
  investmentIncomeNet: string;
  netInterestIncome: string;
  interestIncome: string;
  interestExpense: string;
  nonInterestIncome: string;
  otherNonOperatingIncome: string;
  depreciation: string;
  depreciationAndAmortization: string;
  incomeBeforeTax: string;
  incomeTaxExpense: string;
  interestAndDebtExpense: string;
  netIncomeFromContinuingOperations: string;
  comprehensiveIncomeNetOfTax: string;
  ebit: string;
  ebitda: string;
  netIncome: string;
}

interface BalanceSheet {
  fiscalDateEnding: string;
  reportedCurrency: string;
  totalAssets: string;
  totalCurrentAssets: string;
  cashAndCashEquivalentsAtCarryingValue: string;
  cashAndShortTermInvestments: string;
  inventory: string;
  currentNetReceivables: string;
  totalNonCurrentAssets: string;
  propertyPlantEquipment: string;
  accumulatedDepreciationAmortizationPPE: string;
  intangibleAssets: string;
  intangibleAssetsExcludingGoodwill: string;
  goodwill: string;
  investments: string;
  longTermInvestments: string;
  shortTermInvestments: string;
  otherCurrentAssets: string;
  otherNonCurrentAssets: string;
  totalLiabilities: string;
  totalCurrentLiabilities: string;
  currentAccountsPayable: string;
  deferredRevenue: string;
  currentDebt: string;
  shortTermDebt: string;
  totalNonCurrentLiabilities: string;
  capitalLeaseObligations: string;
  longTermDebt: string;
  currentLongTermDebt: string;
  longTermDebtNoncurrent: string;
  shortLongTermDebtTotal: string;
  otherCurrentLiabilities: string;
  otherNonCurrentLiabilities: string;
  totalShareholderEquity: string;
  treasuryStock: string;
  retainedEarnings: string;
  commonStock: string;
  commonStockSharesOutstanding: string;
}

interface CashFlow {
  fiscalDateEnding: string;
  reportedCurrency: string;
  operatingCashflow: string;
  paymentsForOperatingActivities: string;
  proceedsFromOperatingActivities: string;
  changeInOperatingLiabilities: string;
  changeInOperatingAssets: string;
  depreciationDepletionAndAmortization: string;
  capitalExpenditures: string;
  changeInReceivables: string;
  changeInInventory: string;
  profitLoss: string;
  cashflowFromInvestment: string;
  cashflowFromFinancing: string;
  proceedsFromRepaymentsOfShortTermDebt: string;
  paymentsForRepurchaseOfCommonStock: string;
  paymentsForRepurchaseOfEquity: string;
  paymentsForRepurchaseOfPreferredStock: string;
  dividendPayout: string;
  proceedsFromIssuanceOfCommonStock: string;
  proceedsFromIssuanceOfLongTermDebtAndCapitalSecuritiesNet: string;
  proceedsFromIssuanceOfPreferredStock: string;
  proceedsFromRepurchaseOfEquity: string;
  proceedsFromSaleOfTreasuryStock: string;
  changeInCashAndCashEquivalents: string;
  changeInExchangeRate: string;
  netIncome: string;
}

interface Earnings {
  fiscalDateEnding: string;
  reportedDate: string;
  reportedEPS: string;
  estimatedEPS: string;
  surprise: string;
  surprisePercentage: string;
}

interface NewsSentiment {
  title: string;
  url: string;
  time_published: string;
  authors: string[];
  summary: string;
  banner_image: string;
  source: string;
  category_within_source: string;
  source_domain: string;
  topics: { topic: string; relevance_score: string }[];
  overall_sentiment_score: number;
  overall_sentiment_label: string;
  ticker_sentiment: {
    ticker: string;
    relevance_score: string;
    ticker_sentiment_score: string;
    ticker_sentiment_label: string;
  }[];
}

// Helper to safely parse numbers
const parseNum = (val: string | undefined | null): number | null => {
  if (!val || val === "None" || val === "-") return null;
  const parsed = parseFloat(val);
  return isNaN(parsed) ? null : parsed;
};

export async function fetchCompanyData(symbol: string, options: FetchCompanyDataOptions = {}): Promise<CompanyData> {
  if (!ALPHA_VANTAGE_API_KEY) {
    throw new Error("ALPHA_VANTAGE_API_KEY is not defined");
  }

  const requestedFunctions: AlphaVantageFunction[] = options.functions ?? [
    "OVERVIEW",
    "INCOME_STATEMENT",
    "BALANCE_SHEET",
    "CASH_FLOW",
    "EARNINGS",
    "NEWS_SENTIMENT",
  ];

  const cacheTtlMs = options.cacheTtlMs ?? 5 * 60 * 1000;
  const cacheKey = `${symbol.toUpperCase()}::${requestedFunctions.join(",")}`;

  const cached = companyDataCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.value;
  }

  const existingFlight = inFlightCompanyData.get(cacheKey);
  if (existingFlight) {
    return existingFlight;
  }

  const timeFrom = new Date();
  timeFrom.setDate(timeFrom.getDate() - 30);
  const timeFromStr =
    timeFrom.toISOString().split("T")[0].replace(/-/g, "") + "T0000";

  const allEndpoints: AlphaVantageEndpoint[] = [
    { function: "OVERVIEW" as const, key: "overview" },
    { function: "INCOME_STATEMENT" as const, key: "income" },
    { function: "BALANCE_SHEET" as const, key: "balance" },
    { function: "CASH_FLOW" as const, key: "cashflow" },
    { function: "EARNINGS" as const, key: "earnings" },
    {
      function: "NEWS_SENTIMENT" as const,
      key: "news",
      params: { limit: 20, sort: "LATEST", time_from: timeFromStr },
    },
  ];

  const endpoints = allEndpoints.filter((e) => requestedFunctions.includes(e.function));

  // Helper to fetch with error handling
  const fetchData = async (endpoint: AlphaVantageEndpoint): Promise<unknown> => {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          function: endpoint.function,
          symbol: symbol,
          apikey: ALPHA_VANTAGE_API_KEY,
          ...endpoint.params,
        },
      });

      if (response.data.Note || response.data.Information) {
        console.warn(
          `Alpha Vantage API limit/info for ${endpoint.function}:`,
          response.data
        );
        return null; // Rate limit or other info message
      }

      // Check for empty object or error message
      if (
        Object.keys(response.data).length === 0 ||
        response.data["Error Message"]
      ) {
        console.warn(
          `Alpha Vantage API error for ${endpoint.function}:`,
          response.data
        );
        return null;
      }

      return response.data;
    } catch (error) {
      console.error(`Error fetching ${endpoint.function}:`, error);
      return null;
    }
  };

  const runner = async (): Promise<CompanyData> => {
    const results = options.parallel === false
      ? await (async () => {
          const out: (unknown | null)[] = [];
          for (const ep of endpoints) {
            out.push(await fetchData(ep));
          }
          return out;
        })()
      : await Promise.all(endpoints.map(fetchData));

    const data: Record<string, unknown> = {};
    endpoints.forEach((ep, i) => {
      data[ep.key] = results[i];
    });

    const overview = (isRecord(data.overview) ? data.overview : {}) as Partial<CompanyOverview>;
    const income = getArrayProp<Partial<IncomeStatement>>(data.income, "quarterlyReports");
    const balance = getArrayProp<Partial<BalanceSheet>>(data.balance, "quarterlyReports");
    const cashflow = getArrayProp<Partial<CashFlow>>(data.cashflow, "quarterlyReports");
    const earnings = getArrayProp<Partial<Earnings>>(data.earnings, "quarterlyEarnings");
    const news = getArrayProp<Partial<NewsSentiment>>(data.news, "feed");

    const structured: CompanyData = {
    companyInfo: {
      name: overview.Name || null,
      symbol: overview.Symbol || symbol,
      sector: overview.Sector || null,
      industry: overview.Industry || null,
      description: overview.Description || null,
      currency: overview.Currency || null,
      country: overview.Country || null,
    },
    valuationMetrics: {
      peRatio: parseNum(overview.PERatio),
      pegRatio: parseNum(overview.PEGRatio),
      priceToBook: parseNum(overview.PriceToBookRatio),
      priceToSales: parseNum(overview.PriceToSalesRatioTTM),
      forwardPE: parseNum(overview.ForwardPE),
      trailingPE: parseNum(overview.TrailingPE),
      dividendYield: parseNum(overview.DividendYield),
      marketCap: parseNum(overview.MarketCapitalization),
    },
    profitability: {
      profitMargin: parseNum(overview.ProfitMargin),
      operatingMargin: parseNum(overview.OperatingMarginTTM),
      returnOnAssets: parseNum(overview.ReturnOnAssetsTTM),
      returnOnEquity: parseNum(overview.ReturnOnEquityTTM),
      grossProfitTTM: parseNum(overview.GrossProfitTTM),
      eps: parseNum(overview.EPS),
    },
    growthRates: {
      quarterlyRevenueGrowthYOY: parseNum(overview.QuarterlyRevenueGrowthYOY),
      quarterlyEarningsGrowthYOY: parseNum(overview.QuarterlyEarningsGrowthYOY),
    },
    financialHealth: {
      currentRatio: balance[0]
        ? parseNum(balance[0].totalCurrentAssets) &&
          parseNum(balance[0].totalCurrentLiabilities)
          ? parseNum(balance[0].totalCurrentAssets)! /
            parseNum(balance[0].totalCurrentLiabilities)!
          : null
        : null,
      debtToEquity: balance[0]
        ? parseNum(balance[0].totalLiabilities) &&
          parseNum(balance[0].totalShareholderEquity)
          ? parseNum(balance[0].totalLiabilities)! /
            parseNum(balance[0].totalShareholderEquity)!
          : null
        : null,
      totalDebt: balance[0]
        ? parseNum(balance[0].shortLongTermDebtTotal) ||
          (parseNum(balance[0].shortTermDebt) || 0) +
            (parseNum(balance[0].longTermDebt) || 0)
        : null,
      totalCash: balance[0]
        ? parseNum(balance[0].cashAndCashEquivalentsAtCarryingValue)
        : null,
    },
    recentQuarters: {
      income: income.slice(0, 4).map((r: Partial<IncomeStatement>) => ({
        date: r.fiscalDateEnding || "",
        revenue: parseNum(r.totalRevenue),
        netIncome: parseNum(r.netIncome),
        grossProfit: parseNum(r.grossProfit),
      })),
      balance: balance.slice(0, 4).map((r: Partial<BalanceSheet>) => ({
        date: r.fiscalDateEnding || "",
        totalAssets: parseNum(r.totalAssets),
        totalLiabilities: parseNum(r.totalLiabilities),
        totalEquity: parseNum(r.totalShareholderEquity),
      })),
      cashflow: cashflow.slice(0, 4).map((r: Partial<CashFlow>) => ({
        date: r.fiscalDateEnding || "",
        operatingCashflow: parseNum(r.operatingCashflow),
        capitalExpenditures: parseNum(r.capitalExpenditures),
        freeCashFlow:
          (parseNum(r.operatingCashflow) || 0) -
          (parseNum(r.capitalExpenditures) || 0),
      })),
    },
    earningsHistory: earnings.slice(0, 8).map((r: Partial<Earnings>) => ({
      date: r.fiscalDateEnding || "",
      reportedDate: r.reportedDate || "",
      reportedEPS: parseNum(r.reportedEPS),
      estimatedEPS: parseNum(r.estimatedEPS),
      surprise: parseNum(r.surprise),
      surprisePercentage: parseNum(r.surprisePercentage),
    })),
    news: news.slice(0, 10).map((n: Partial<NewsSentiment>) => ({
      title: n.title || "",
      url: n.url || "",
      timePublished: n.time_published || "",
      summary: n.summary || "",
      source: n.source || "",
      sentimentScore: typeof n.overall_sentiment_score === "number" ? n.overall_sentiment_score : 0,
      sentimentLabel: n.overall_sentiment_label || "",
    })),
    };

    companyDataCache.set(cacheKey, { expiresAt: Date.now() + cacheTtlMs, value: structured });
    return structured;
  };

  const promise = runner().finally(() => {
    inFlightCompanyData.delete(cacheKey);
  });
  inFlightCompanyData.set(cacheKey, promise);
  return promise;
}
