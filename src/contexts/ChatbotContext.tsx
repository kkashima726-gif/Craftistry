import React, { createContext, useContext, useState, ReactNode } from 'react';
import { huggingFaceService, ChatResponse } from '../services/huggingFaceService';
import { recommendationService } from '../services/recommendationService';
import { featuredProducts } from '../data/mockData';

export interface ChatMessage {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
  type?: 'text' | 'quick_reply' | 'product_suggestion';
  quickReplies?: string[];
  productData?: any;
}

interface ChatbotContextType {
  messages: ChatMessage[];
  isOpen: boolean;
  isLoading: boolean;
  isHuggingFaceEnabled: boolean;
  sendMessage: (message: string) => void;
  toggleChatbot: () => void;
  closeChatbot: () => void;
  openChatbot: () => void;
  resetConversation: () => void;
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

export const useChatbot = () => {
  const context = useContext(ChatbotContext);
  if (context === undefined) {
    throw new Error('useChatbot must be used within a ChatbotProvider');
  }
  return context;
};

interface ChatbotProviderProps {
  children: ReactNode;
}

export function ChatbotProvider({ children }: ChatbotProviderProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      text: "Hi! I'm your Craftistry AI assistant powered by Hugging Face. I can help you find authentic handcrafted items, answer questions about artisans, or assist with your orders. How can I help you today?",
      sender: 'bot',
      timestamp: new Date(),
      type: 'text',
      quickReplies: [
        "Browse Products",
        "Find Artisans",
        "Order Help",
        "About Craftistry"
      ]
    }
  ]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isHuggingFaceEnabled] = useState(() => {
    // Check if Hugging Face API key is available
    return !!(import.meta.env.VITE_HUGGINGFACE_API_KEY);
  });

  const isRecommendationRequest = (message: string): boolean => {
    const lowerMessage = message.toLowerCase();
    const recommendationKeywords = [
      'recommend', 'suggest', 'similar', 'like this', 'what should i buy',
      'what do you recommend', 'show me more', 'other products', 'related',
      'you might like', 'based on', 'personalized', 'for me'
    ];
    return recommendationKeywords.some(keyword => lowerMessage.includes(keyword));
  };

  const getRecommendationResponse = async (message: string): Promise<ChatMessage> => {
    try {
      // Get personalized recommendations
      const result = recommendationService.getRecommendations(featuredProducts, {
        viewedProducts: [],
        cartItems: [],
        favoriteProducts: [],
        purchaseHistory: []
      }, 4);

      const productList = result.products.map(product => 
        `• ${product.title} (${product.category}) - ₹${product.price.toLocaleString()}`
      ).join('\n');

      return {
        id: (Date.now() + 1).toString(),
        text: `Based on your interests, here are some handcrafted treasures I recommend:\n\n${productList}\n\n${result.reason}. These items are carefully selected for their quality and authenticity. Would you like to know more about any of these products?`,
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
        quickReplies: [
          "Tell me more about these",
          "Show me different products",
          "Browse by category",
          "View all products"
        ]
      };
    } catch (error) {
      console.error('Error generating recommendations:', error);
      return {
        id: (Date.now() + 1).toString(),
        text: "I'd love to recommend some products for you! Let me suggest some popular handcrafted items that our customers love. You can browse our collection or tell me what specific type of art you're interested in.",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
        quickReplies: [
          "Browse Products",
          "Show Madhubani Art",
          "Show Gond Art",
          "Show Warli Art"
        ]
      };
    }
  };

  const generateBotResponse = (userMessage: string): ChatMessage => {
    const lowerMessage = userMessage.toLowerCase();
    
    // Product-related responses
    if (lowerMessage.includes('product') || lowerMessage.includes('item') || lowerMessage.includes('art')) {
      return {
        id: Date.now().toString(),
        text: "I'd love to help you find the perfect handcrafted item! We have beautiful pieces in categories like Madhubani Art, Gond Art, Warli Painting, and more. Would you like me to show you some featured products?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'quick_reply',
        quickReplies: [
          "Show Madhubani Art",
          "Show Gond Art",
          "Show Warli Painting",
          "Browse All Products"
        ]
      };
    }
    
    // Artisan-related responses
    if (lowerMessage.includes('artisan') || lowerMessage.includes('artist') || lowerMessage.includes('maker')) {
      return {
        id: Date.now().toString(),
        text: "Our artisans are incredibly talented! We have verified artisans from across India specializing in traditional crafts. Each artisan has their own story and unique techniques. Would you like to learn about a specific art form?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'quick_reply',
        quickReplies: [
          "Meet Our Artisans",
          "Artisan Stories",
          "Traditional Techniques",
          "Browse Products"
        ]
      };
    }
    
    // Order-related responses
    if (lowerMessage.includes('order') || lowerMessage.includes('purchase') || lowerMessage.includes('buy') || lowerMessage.includes('cart')) {
      return {
        id: Date.now().toString(),
        text: "I can help you with your orders! You can track your orders, check order status, or get help with shipping. Would you like to view your orders or need specific order assistance?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'quick_reply',
        quickReplies: [
          "Track My Order",
          "Show My Orders",
          "Order Status",
          "Shipping Info"
        ]
      };
    }
    
    // About Craftistry responses
    if (lowerMessage.includes('about') || lowerMessage.includes('craftistry') || lowerMessage.includes('company')) {
      return {
        id: Date.now().toString(),
        text: "Craftistry is an AI-powered marketplace connecting authentic artisans with global buyers. We help preserve traditional crafts while empowering artisans to reach worldwide markets. Our platform features verified artisans and authentic handcrafted items.",
        sender: 'bot',
        timestamp: new Date(),
        type: 'quick_reply',
        quickReplies: [
          "Our Mission",
          "How It Works",
          "Artisan Support",
          "Contact Us"
        ]
      };
    }
    
    // Help responses
    if (lowerMessage.includes('help') || lowerMessage.includes('support')) {
      return {
        id: Date.now().toString(),
        text: "I'm here to help! I can assist you with finding products, learning about artisans, managing orders, or answering questions about Craftistry. What specific help do you need?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'quick_reply',
        quickReplies: [
          "Product Search",
          "Account Help",
          "Technical Support",
          "Live Chat"
        ]
      };
    }
    
    // Default response
    return {
      id: Date.now().toString(),
      text: "That's interesting! I'm here to help you discover authentic handcrafted items and connect with talented artisans. You can ask me about products, artisans, orders, or anything related to Craftistry. How can I assist you?",
      sender: 'bot',
      timestamp: new Date(),
      type: 'quick_reply',
      quickReplies: [
        "Browse Products",
        "Find Artisans",
        "Order Help",
        "About Craftistry"
      ]
    };
  };

  const sendMessage = async (message: string) => {
    if (!message.trim()) return;

    // Add user message
    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      text: message,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      let botResponse: ChatMessage;
      
      // Check if user is asking for recommendations
      if (isRecommendationRequest(message)) {
        botResponse = await getRecommendationResponse(message);
      } else if (isHuggingFaceEnabled) {
        // Use Hugging Face AI
        const response = await huggingFaceService.generateResponse(message);
        botResponse = {
          id: (Date.now() + 1).toString(),
          text: response.text,
          sender: 'bot',
          timestamp: new Date(),
          type: 'text',
          quickReplies: response.confidence && response.confidence > 0.7 ? [
            "Tell me more",
            "Show me products",
            "Help with order",
            "Contact support"
          ] : undefined
        };
      } else {
        // Use fallback responses
        botResponse = generateBotResponse(message);
      }
      
      setMessages(prev => [...prev, botResponse]);
    } catch (error) {
      console.error('Error generating response:', error);
      
      // Fallback to predefined response
      const fallbackResponse = generateBotResponse(message);
      setMessages(prev => [...prev, fallbackResponse]);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleChatbot = () => {
    setIsOpen(prev => !prev);
  };

  const closeChatbot = () => {
    setIsOpen(false);
  };

  const openChatbot = () => {
    setIsOpen(true);
  };

  const resetConversation = () => {
    huggingFaceService.resetConversation();
    setMessages([
      {
        id: '1',
        text: "Hi! I'm your Craftistry AI assistant powered by Hugging Face. I can help you find authentic handcrafted items, answer questions about artisans, or assist with your orders. How can I help you today?",
        sender: 'bot',
        timestamp: new Date(),
        type: 'text',
        quickReplies: [
          "Browse Products",
          "Find Artisans",
          "Order Help",
          "About Craftistry"
        ]
      }
    ]);
  };

  const value: ChatbotContextType = {
    messages,
    isOpen,
    isLoading,
    isHuggingFaceEnabled,
    sendMessage,
    toggleChatbot,
    closeChatbot,
    openChatbot,
    resetConversation
  };

  return (
    <ChatbotContext.Provider value={value}>
      {children}
    </ChatbotContext.Provider>
  );
}
