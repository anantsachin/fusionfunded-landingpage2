import { GoogleGenAI, Modality } from "@google/genai";
import { BlogPost } from "./types";

const getClient = () => new GoogleGenAI({ apiKey: process.env.NEXT_PUBLIC_GEMINI_API_KEY || '' });

/**
 * Enhances a raw user query into a sophisticated prompt.
 */
export const enhancePrompt = async (rawQuery: string): Promise<string> => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `You are an expert educational content strategist and prompt engineer. Transform the raw learner query into a structured, detailed creative brief that downstream AI models can follow.

    Output Requirements (Markdown, no code fences):
    Objective:
    - One sentence summarizing the specific learning goal.
    Key Context:
    - 2-3 bullets explaining audience, subject focus, and any inferred background that clarifies intent.
    Tone & Style:
    - 2 bullets describing the desired voice, complexity, and formatting expectations.
    Deliverables:
    - 2-3 bullets listing concrete outputs the model should create (e.g., outline, examples, calls to action).
    Constraints:
    - 1-2 bullets covering timeline, data limits, compliance, or tooling boundaries.

    Rules:
    - Fill gaps with reasonable assumptions that improve specificity.
    - Keep the entire brief under 150 words.
    - Do not mention this instruction block—only return the enhanced prompt.

    Raw Query: """${rawQuery}"""

    Return only the enhanced prompt.`,
  });
  return response.text || "";
};

/**
 * Generates a structured blog post using Search Grounding.
 * Uses a Markdown-based structure for reliability instead of JSON.
 */
export const generateBlogPost = async (topic: string): Promise<BlogPost> => {
  const ai = getClient();

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Write a short, high-impact educational blog post (approx 150-200 words) about: ${topic}. 
    Use the Google Search tool to find recent information.
    
    STRICT OUTPUT FORMAT (Markdown):
    Line 1: # [Engaging Title]
    Line 2: [Blank]
    Body: Write the content in STRICT BULLET POINT FORMAT. 
    - Focus on key facts and actionable insights.
    - Use bolding (**text**) for emphasis.
    - Keep it concise.
    Last Line: Tags: [tag1, tag2, tag3]
    
    Do NOT wrap the output in json or code blocks. Just return the raw text.`,
    config: {
      tools: [{ googleSearch: {} }],
    },
  });

  const text = response.text || "";
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

  // Extract sources
  const sources = groundingChunks
    .map((chunk: { web?: { title?: string; uri?: string } }) => (chunk.web && chunk.web.title && chunk.web.uri) ? { title: chunk.web.title, uri: chunk.web.uri } : null)
    .filter((s): s is { title: string; uri: string } => s !== null);

  // Manual Parsing of the structured text response
  const lines = text.split('\n');
  let title = `Insights on ${topic}`;
  let tags = ["Finance", "Education"];
  const contentLines: string[] = [];

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line) continue;

    if (line.startsWith('# ') && contentLines.length === 0) {
      // It's the title (only if we haven't found content yet)
      title = line.replace('# ', '').trim();
    } else if (line.startsWith('Tags:')) {
      // It's the tags line
      const tagString = line.replace('Tags:', '').trim();
      tags = tagString.split(',').map(t => t.trim());
    } else {
      // It's content
      // Remove any leftover markdown code block markers if they exist
      if (!line.startsWith('```')) {
         contentLines.push(line);
      }
    }
  }

  return {
    title: title,
    content: contentLines.join('\n'),
    tags: tags,
    sources: sources,
  };
};

/**
 * Generates a biography for a trader/investor.
 */
export const generateTraderBio = async (name: string): Promise<string> => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: `Write a concise biography of ${name} (max 150 words). Focus on their trading style and famous achievements.`,
  });
  return response.text || "Biography unavailable.";
};

/**
 * Generates audio (TTS) from text and returns a Blob URL.
 */
export const generateSpeech = async (text: string, voice: string = 'Kore'): Promise<string | null> => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text: text.substring(0, 2000) }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: voice },
        },
      },
    },
  });

  const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
  if (!base64Audio) return null;

  const binaryString = atob(base64Audio);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  
  const wavBytes = addWavHeader(bytes, 24000, 1);
  const wavBlob = new Blob([wavBytes], { type: 'audio/wav' });
  return URL.createObjectURL(wavBlob);
};

function addWavHeader(samples: Uint8Array, sampleRate: number, numChannels: number) {
  const buffer = new ArrayBuffer(44 + samples.length);
  const view = new DataView(buffer);
  
  const writeString = (view: DataView, offset: number, string: string) => {
    for (let i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  };

  writeString(view, 0, 'RIFF');
  view.setUint32(4, 36 + samples.length, true);
  writeString(view, 8, 'WAVE');
  writeString(view, 12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true); 
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * 2, true);
  view.setUint16(32, numChannels * 2, true);
  view.setUint16(34, 16, true);
  writeString(view, 36, 'data');
  view.setUint32(40, samples.length, true);

  const pcmData = new Uint8Array(buffer, 44);
  pcmData.set(samples);

  return buffer;
}
