const { GoogleGenAI, Type } = require('@google/genai');
const env = require('../config/env');

const briefResponseSchema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING },
    confirmedRequirements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item: { type: Type.STRING },
          sourcePhrase: { type: Type.STRING },
          status: { type: Type.STRING },
        },
        required: ['item', 'sourcePhrase', 'status'],
      },
    },
    unclearRequirements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item: { type: Type.STRING },
          sourcePhrase: { type: Type.STRING },
          status: { type: Type.STRING },
        },
        required: ['item', 'sourcePhrase', 'status'],
      },
    },
    missingRequirements: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          item: { type: Type.STRING },
          sourcePhrase: { type: Type.STRING },
          status: { type: Type.STRING },
        },
        required: ['item', 'sourcePhrase', 'status'],
      },
    },
    briefSections: {
      type: Type.OBJECT,
      properties: {
        overview: { type: Type.STRING },
        targetUsers: { type: Type.STRING },
        coreFeatures: { type: Type.STRING },
        timeline: { type: Type.STRING },
        budget: { type: Type.STRING },
        constraints: { type: Type.STRING },
      },
      required: ['overview', 'targetUsers', 'coreFeatures', 'timeline', 'budget', 'constraints'],
    },
    deliverables: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          id: { type: Type.STRING },
          title: { type: Type.STRING },
          completed: { type: Type.BOOLEAN },
        },
        required: ['id', 'title', 'completed'],
      },
    },
    clientQuestions: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          priority: { type: Type.STRING },
          question: { type: Type.STRING },
          reason: { type: Type.STRING },
        },
        required: ['priority', 'question', 'reason'],
      },
    },
  },
  required: [
    'title',
    'confirmedRequirements',
    'unclearRequirements',
    'missingRequirements',
    'briefSections',
    'deliverables',
    'clientQuestions',
  ],
};

async function analyzeWithGemini(projectRequest) {
  if (!env.geminiApiKey) {
    const err = new Error('GEMINI_API_KEY is not configured on the server.');
    err.code = 'MISSING_API_KEY';
    err.status = 503;
    throw err;
  }

  const ai = new GoogleGenAI({ apiKey: env.geminiApiKey });

  const prompt = `You are BriefReady, an expert technical project manager.
Analyze the following raw client project request and extract ONLY what is explicitly stated.
Rules:
1. Never invent or assume unstated requirements, budgets, timelines, or tech stacks.
2. If something is not stated, put "To be confirmed" in briefSections and list it in missingRequirements.
3. For every confirmed or unclear requirement, include the exact sourcePhrase from the client request.
4. Set status to "CONFIRMED", "UNCLEAR", or "MISSING" respectively.
5. Set priority in clientQuestions to "HIGH", "MEDIUM", or "LOW".

Client Request:
"""
${projectRequest}
"""`;

  const response = await ai.models.generateContent({
    model: 'gemini-3.8-flash',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: briefResponseSchema,
    },
  });

  const parsed = JSON.parse(response.text);
  return {
    ...parsed,
    analysisMode: 'LIVE_AI',
    disclaimer: 'Live Gemini AI Analysis (gemini-3.8-flash): Grounded strictly in the provided request.',
  };
}

module.exports = { analyzeWithGemini };
