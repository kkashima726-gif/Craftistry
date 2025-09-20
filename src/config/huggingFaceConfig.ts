// Hugging Face Configuration
// To use the Hugging Face chatbot, you need to:
// 1. Get an API key from https://huggingface.co/settings/tokens
// 2. Create a .env.local file in your project root
// 3. Add: VITE_HUGGINGFACE_API_KEY=your_api_key_here

export const HUGGING_FACE_CONFIG = {
  // API Key - set this in your .env.local file
  API_KEY: import.meta.env.VITE_HUGGINGFACE_API_KEY || '',
  
  // Model configuration
  CHAT_MODEL: import.meta.env.VITE_CHAT_MODEL || 'microsoft/DialoGPT-medium',
  TEXT_GENERATION_MODEL: import.meta.env.VITE_TEXT_GENERATION_MODEL || 'microsoft/DialoGPT-medium',
  
  // Generation parameters
  MAX_NEW_TOKENS: 150,
  TEMPERATURE: 0.7,
  TOP_P: 0.9,
  DO_SAMPLE: true,
  
  // Context management
  MAX_CONVERSATION_HISTORY: 20,
  CONTEXT_WINDOW: 10,
};

// Check if Hugging Face is enabled
export const isHuggingFaceEnabled = (): boolean => {
  return !!HUGGING_FACE_CONFIG.API_KEY;
};

// Get API key with validation
export const getHuggingFaceApiKey = (): string => {
  const apiKey = HUGGING_FACE_CONFIG.API_KEY;
  
  if (!apiKey) {
    console.warn('Hugging Face API key not found. Please set VITE_HUGGINGFACE_API_KEY in your .env.local file');
  }
  
  return apiKey;
};
