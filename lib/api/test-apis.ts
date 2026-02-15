// Test file for API sample data
import { getSampleData } from './sample-data';

// Test each API with sample data
export function testAPIs() {
  console.log('=== Testing API Sample Data ===\n');

  // Alpha Vantage Tests
  console.log('1. ALPHA VANTAGE:');
  const avQuote = getSampleData('alphaVantage', 'quote');
  console.log('Quote:', avQuote);
  
  const avRSI = getSampleData('alphaVantage', 'rsi');
  console.log('RSI:', avRSI);
  
  const avMACD = getSampleData('alphaVantage', 'macd');
  console.log('MACD:', avMACD);

  // Finnhub Tests
  console.log('\n2. FINNHUB:');
  const finnhubQuote = getSampleData('finnhub', 'quote');
  console.log('Quote:', finnhubQuote);
  
  const finnhubNews = getSampleData('finnhub', 'news');
  console.log('News:', finnhubNews);

  // Financial Modeling Prep Tests
  console.log('\n3. FINANCIAL MODELING PREP:');
  const fmpProfile = getSampleData('financialModelingPrep', 'profile');
  console.log('Profile:', fmpProfile);
  
  const fmpPortfolio = getSampleData('financialModelingPrep', 'portfolio');
  console.log('Portfolio:', fmpPortfolio);

  // Marketstack Tests
  console.log('\n4. MARKETSTACK:');
  const msEOD = getSampleData('marketstack', 'eod');
  console.log('EOD:', msEOD);
  
  const msScenario = getSampleData('marketstack', 'scenario');
  console.log('Scenario:', msScenario);

  // Twelve Data Tests
  console.log('\n5. TWELVE DATA:');
  const tdQuote = getSampleData('twelveData', 'quote');
  console.log('Quote:', tdQuote);
  
  const tdRisk = getSampleData('twelveData', 'risk');
  console.log('Risk:', tdRisk);

  // OpenRouter Tests
  console.log('\n6. OPENROUTER:');
  const orChat = getSampleData('openRouter', 'chat');
  console.log('Chat:', orChat);
  
  const orPsychology = getSampleData('openRouter', 'psychology');
  console.log('Psychology:', orPsychology);
}

// Example usage in components:
export function useSampleData(api: string, endpoint: string) {
  return getSampleData(api, endpoint);
}

// Manual test data for direct testing:
export const manualTestData = {
  // For Alpha Vantage Trade Idea Generator
  alphaVantageTradeIdea: {
    symbol: "AAPL",
    quote: {
      "Global Quote": {
        "01. symbol": "AAPL",
        "05. price": "260.33",
        "09. change": "-2.03",
        "10. change percent": "-0.7737%"
      }
    },
    rsi: {
      "Technical Analysis: RSI": {
        "2026-01-07 15:45": { "RSI": "45.23" }
      }
    },
    macd: {
      "Technical Analysis: MACD": {
        "2026-01-07 15:45": {
          "MACD": "-0.234",
          "MACD_Signal": "-0.187",
          "MACD_Hist": "-0.047"
        }
      }
    }
  },

  // For Finnhub Market Assistant
  finnhubMarketAssistant: {
    symbol: "AAPL",
    quote: {
      current: 260.33,
      change: -2.03,
      percentChange: -0.77,
      high: 263.68,
      low: 259.81
    },
    news: [
      {
        headline: "Apple announces new AI features",
        source: "TechCrunch",
        summary: "Apple reveals groundbreaking AI integration..."
      }
    ]
  }
};
