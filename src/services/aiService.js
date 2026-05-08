import axios from 'axios';
import { HF_API_BASE_URL } from '../utils/constants';

// Uses the /api/hf Vite proxy → https://api-inference.huggingface.co
// Model: Mistral-7B-Instruct-v0.2
const HF_MODEL_PATH = `${HF_API_BASE_URL}/mistralai/Mistral-7B-Instruct-v0.2`;

export const askChatbot = async (message, contextData) => {
  // === ENV VAR VALIDATION ===
  // In Vite, always use import.meta.env — NOT process.env
  const apiKey = import.meta.env.VITE_AI_TOKEN;

  console.group('[SpacePulse] HuggingFace Token Check');
  console.log('VITE_AI_TOKEN present:', apiKey !== undefined);
  console.log(
    'VITE_AI_TOKEN value:',
    typeof apiKey === 'string' && apiKey.trim().length > 0
      ? `Set ✓ (length: ${apiKey.length})`
      : `EMPTY or MISSING ✗ (value: "${apiKey}")`
  );
  console.groupEnd();

  if (!apiKey || !apiKey.trim()) {
    const msg =
      typeof apiKey === 'string' && apiKey.length === 0
        ? 'VITE_AI_TOKEN is set but EMPTY in your .env file. Please add your HuggingFace token.'
        : 'VITE_AI_TOKEN is not defined. Add it to your .env file in the project root.';
    console.error('[SpacePulse]', msg);
    throw new Error(msg);
  }

  const prompt = `<s>[INST] You are SpacePulse AI, a helpful assistant on a space dashboard. Answer ONLY using the provided dashboard data context. If information is unavailable, say: 'I don't have that information in dashboard data.' Do not use external knowledge.

DASHBOARD DATA CONTEXT:
${JSON.stringify(contextData)}

User question: ${message} [/INST]`;

  try {
    const response = await axios.post(
      HF_MODEL_PATH,
      {
        inputs: prompt,
        parameters: {
          max_new_tokens: 150,
          temperature: 0.1,
          return_full_text: false,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey.trim()}`,
          'Content-Type': 'application/json',
        },
      }
    );

    if (response.data && response.data.length > 0) {
      return response.data[0].generated_text.trim();
    }
    return "I couldn't process that request.";
  } catch (error) {
    console.error('[SpacePulse] HuggingFace request failed:', error.response?.status, error.response?.data || error.message);
    throw error;
  }
};
