import axios from 'axios';

const OPENROUTER_BASE_URL = 'https://openrouter.ai/api/v1';
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY || '';

export interface ChatMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface ChatCompletion {
  id: string;
  choices: {
    index: number;
    message: {
      role: string;
      content: string;
    };
    finish_reason: string;
  }[];
  created: number;
  model: string;
  object: string;
  usage: {
    prompt_tokens: number;
    completion_tokens: number;
    total_tokens: number;
  };
}

export interface PsychologyInsight {
  mood: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral';
  emotionalState: string;
  biases: string[];
  recommendations: string[];
  riskTolerance: 'Low' | 'Medium' | 'High';
  disciplineScore: number;
  mindset: 'Growth' | 'Fixed' | 'Learning';
  actionPlan: string[];
}

export class OpenRouterService {
  private apiKey: string;
  private model: string;

  constructor() {
    this.apiKey = OPENROUTER_API_KEY;
    // Use a free model from OpenRouter
    this.model = 'meta-llama/llama-3.2-3b-instruct:free';
  }

  async chatCompletion(messages: ChatMessage[]): Promise<ChatCompletion> {
    try {
      const response = await axios.post(`${OPENROUTER_BASE_URL}/chat/completions`, {
        model: this.model,
        messages,
        temperature: 0.7,
        max_tokens: 1000
      }, {
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json'
        }
      });

      return response.data;
    } catch (error: unknown) {
      console.error('Error with OpenRouter API:', error);

      const axiosError = error as { response?: { status?: number } };
      // Handle rate limit specifically
      if (axiosError.response?.status === 429) {
        throw new Error('API rate limit exceeded. Please try again later.');
      }

      throw new Error('Failed to get AI response');
    }
  }

  async analyzePsychology(userInput: string): Promise<PsychologyInsight> {
    try {
      const systemPrompt = `You are a trading psychology expert. Analyze the user's emotional state and trading mindset based on their input. 
      
      Provide analysis in the following JSON format:
      {
        "mood": "brief emotional state",
        "sentiment": "Positive/Negative/Neutral", 
        "emotionalState": "detailed emotional description",
        "biases": ["list of potential cognitive biases"],
        "recommendations": ["list of actionable recommendations"],
        "riskTolerance": "Low/Medium/High",
        "disciplineScore": 0-100,
        "mindset": "Growth/Fixed/Learning",
        "actionPlan": ["specific steps to take"]
      }
      
      Focus on trading psychology, emotional control, and decision-making patterns. Be concise but insightful.`;

      const messages: ChatMessage[] = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userInput }
      ];

      const response = await this.chatCompletion(messages);
      const content = response.choices[0]?.message?.content || '{}';

      try {
        const parsed = JSON.parse(content);
        return parsed as PsychologyInsight;
      } catch {
        // Fallback if JSON parsing fails
        return {
          mood: 'Uncertain',
          sentiment: 'Neutral',
          emotionalState: 'Unable to determine emotional state',
          biases: ['Unknown'],
          recommendations: ['Take a moment to reflect on your current emotional state before trading'],
          riskTolerance: 'Medium',
          disciplineScore: 50,
          mindset: 'Learning',
          actionPlan: ['Focus on emotional awareness']
        };
      }
    } catch (_error) {
      console.error('Error analyzing psychology:', _error);
      throw new Error('Failed to analyze psychology');
    }
  }

  async getDisciplineNudge(userMood: string): Promise<string> {
    try {
      const systemPrompt = `You are a trading discipline coach. Based on the user's mood about the market, provide a concise, actionable nudge to help them maintain discipline.
      
      Guidelines:
      - Keep response under 100 words
      - Focus on emotional control and patience
      - Provide specific, actionable advice
      - Be encouraging but firm
      - Avoid giving trading advice
      - Focus on process, not outcomes
      
      Examples:
      - "Feeling anxious about missing a move? Remember: the market will always have opportunities. Protect your capital by waiting for your setup."
      - "Overconfident after a win? This is when mistakes happen. Stick to your plan and position sizing. One trade doesn't make a career."`;

      const messages: ChatMessage[] = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userMood }
      ];

      const response = await this.chatCompletion(messages);
      return response.choices[0]?.message?.content || 'Take a deep breath and remember your trading plan.';
    } catch (_error) {
      console.error('Error getting discipline nudge:', _error);
      return 'Remember to stick to your trading plan and maintain emotional discipline.';
    }
  }

  async getEmotionalCoaching(situation: string): Promise<string> {
    try {
      const systemPrompt = `You are an emotional intelligence coach for traders. Provide guidance for handling the emotional challenges of trading.
      
      Focus on:
      - Emotional regulation techniques
      - Mindfulness and patience
      - Dealing with FOMO and fear
      - Maintaining objectivity
      - Process-oriented thinking
      
      Keep responses practical and actionable, not philosophical.`;

      const messages: ChatMessage[] = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: situation }
      ];

      const response = await this.chatCompletion(messages);
      return response.choices[0]?.message?.content || 'Focus on your process and control what you can control.';
    } catch (_error) {
      console.error('Error getting emotional coaching:', _error);
      return 'Focus on your trading process and maintain emotional balance.';
    }
  }

  async assessTradingMindset(tradingJournal: string): Promise<{
    strengths: string[];
    weaknesses: string[];
    improvements: string[];
    mindsetScore: number;
  }> {
    try {
      const systemPrompt = `Analyze the trading journal entry and assess the trader's mindset. 
      
      Return JSON with:
      {
        "strengths": ["list of psychological strengths"],
        "weaknesses": ["list of psychological weaknesses"], 
        "improvements": ["specific improvement suggestions"],
        "mindsetScore": 0-100
      }
      
      Look for patterns in emotional control, discipline, patience, risk management, and learning orientation.`;

      const messages: ChatMessage[] = [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: tradingJournal }
      ];

      const response = await this.chatCompletion(messages);
      const content = response.choices[0]?.message?.content || '{}';

      try {
        return JSON.parse(content);
      } catch {
        return {
          strengths: ['Self-awareness'],
          weaknesses: ['Unknown'],
          improvements: ['Keep journaling regularly'],
          mindsetScore: 50
        };
      }
    } catch (_error) {
      console.error('Error assessing trading mindset:', _error);
      throw new Error('Failed to assess trading mindset');
    }
  }
}

export const openRouterService = new OpenRouterService();
