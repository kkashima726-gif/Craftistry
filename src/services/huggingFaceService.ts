import { HfInference } from '@huggingface/inference';

// Initialize Hugging Face client
const hf = new HfInference(import.meta.env.VITE_HUGGINGFACE_API_KEY || '');

// Model configuration
const CHAT_MODEL = import.meta.env.VITE_CHAT_MODEL || 'microsoft/DialoGPT-medium';
const TEXT_GENERATION_MODEL = import.meta.env.VITE_TEXT_GENERATION_MODEL || 'microsoft/DialoGPT-medium';

// Context for the chatbot about Craftistry
const CRAFTISTRY_CONTEXT = `
You are an AI assistant for Craftistry, an AI-powered marketplace connecting authentic artisans with global buyers. 

About Craftistry:
- We help preserve traditional crafts while empowering artisans to reach worldwide markets
- Our platform features verified artisans and authentic handcrafted items
- We support various art forms like Madhubani Art, Gond Art, Warli Painting, Mandana Drawing, Pichwai Painting, and more
- We provide AI-powered tools for artisans to create shops and product listings
- We offer multi-language support and smart discovery features
- We ensure trust and authenticity through verified profiles

Your role:
- Help users find authentic handcrafted items
- Provide information about artisans and their stories
- Assist with orders, shipping, and customer service
- Explain traditional craft techniques and materials
- Guide users through the platform features
- Be friendly, helpful, and knowledgeable about crafts and artisans

Always be helpful, informative, and maintain a conversational tone. If you don't know something specific about Craftistry, you can ask the user for more details or suggest they contact support.
`;

export interface ChatResponse {
  text: string;
  confidence?: number;
  error?: string;
}

export class HuggingFaceService {
  private static instance: HuggingFaceService;
  private conversationHistory: string[] = [];

  private constructor() {
    // Initialize conversation with context
    this.conversationHistory.push(CRAFTISTRY_CONTEXT);
  }

  public static getInstance(): HuggingFaceService {
    if (!HuggingFaceService.instance) {
      HuggingFaceService.instance = new HuggingFaceService();
    }
    return HuggingFaceService.instance;
  }

  public async generateResponse(userMessage: string): Promise<ChatResponse> {
    try {
      // Add user message to conversation history
      this.conversationHistory.push(`User: ${userMessage}`);
      
      // Prepare context for the model
      const context = this.conversationHistory.join('\n');
      
      // Generate response using Hugging Face
      const response = await hf.textGeneration({
        model: TEXT_GENERATION_MODEL,
        inputs: context,
        parameters: {
          max_new_tokens: 150,
          temperature: 0.7,
          top_p: 0.9,
          do_sample: true,
          return_full_text: false,
        },
      });

      if (response && response.length > 0) {
        const botResponse = response[0].generated_text?.trim() || '';
        
        // Clean up the response
        const cleanedResponse = this.cleanResponse(botResponse);
        
        // Add bot response to conversation history
        this.conversationHistory.push(`Assistant: ${cleanedResponse}`);
        
        // Keep only last 10 exchanges to manage context length
        if (this.conversationHistory.length > 20) {
          this.conversationHistory = this.conversationHistory.slice(-20);
        }
        
        return {
          text: cleanedResponse,
          confidence: 0.8
        };
      } else {
        throw new Error('No response generated');
      }
    } catch (error) {
      console.error('Hugging Face API error:', error);
      
      // Fallback to predefined responses
      return this.getFallbackResponse(userMessage);
    }
  }

  private cleanResponse(response: string): string {
    // Remove any unwanted prefixes or suffixes
    let cleaned = response
      .replace(/^Assistant:\s*/i, '')
      .replace(/^Bot:\s*/i, '')
      .replace(/^AI:\s*/i, '')
      .replace(/\n.*$/s, '') // Remove everything after first newline
      .trim();
    
    // Ensure response ends with proper punctuation
    if (cleaned && !cleaned.match(/[.!?]$/)) {
      cleaned += '.';
    }
    
    return cleaned || "I'm here to help you with Craftistry! How can I assist you today?";
  }

  private getFallbackResponse(userMessage: string): ChatResponse {
    const lowerMessage = userMessage.toLowerCase();
    
    // Product-related responses
    if (lowerMessage.includes('product') || lowerMessage.includes('item') || lowerMessage.includes('art')) {
      return {
        text: "I'd love to help you find the perfect handcrafted item! We have beautiful pieces in categories like Madhubani Art, Gond Art, Warli Painting, and more. Would you like me to show you some featured products?",
        confidence: 0.6
      };
    }
    
    // Artisan-related responses
    if (lowerMessage.includes('artisan') || lowerMessage.includes('artist') || lowerMessage.includes('maker')) {
      return {
        text: "Our artisans are incredibly talented! We have verified artisans from across India specializing in traditional crafts. Each artisan has their own story and unique techniques. Would you like to learn about a specific art form?",
        confidence: 0.6
      };
    }
    
    // Order-related responses
    if (lowerMessage.includes('order') || lowerMessage.includes('purchase') || lowerMessage.includes('buy') || lowerMessage.includes('cart')) {
      return {
        text: "I can help you with your order! You can add items to your cart, track your orders, or get help with shipping. All our products are carefully crafted and shipped with love. What would you like to know?",
        confidence: 0.6
      };
    }
    
    // About Craftistry responses
    if (lowerMessage.includes('about') || lowerMessage.includes('craftistry') || lowerMessage.includes('company')) {
      return {
        text: "Craftistry is an AI-powered marketplace connecting authentic artisans with global buyers. We help preserve traditional crafts while empowering artisans to reach worldwide markets. Our platform features verified artisans and authentic handcrafted items.",
        confidence: 0.6
      };
    }
    
    // Help responses
    if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return {
        text: "I'm here to help! I can assist you with finding products, learning about artisans, managing orders, or answering questions about Craftistry. What specific help do you need?",
        confidence: 0.6
      };
    }
    
    // Default response
    return {
      text: "That's interesting! I'm here to help you discover authentic handcrafted items and connect with talented artisans. You can ask me about products, artisans, orders, or anything related to Craftistry. How can I assist you?",
      confidence: 0.5
    };
  }

  public resetConversation(): void {
    this.conversationHistory = [CRAFTISTRY_CONTEXT];
  }

  public getConversationHistory(): string[] {
    return [...this.conversationHistory];
  }
}

// Export singleton instance
export const huggingFaceService = HuggingFaceService.getInstance();
