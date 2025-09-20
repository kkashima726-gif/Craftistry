import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, User, Minimize2, Maximize2, Heart, ThumbsUp, ThumbsDown, Star, ShoppingCart, Eye, MessageCircle, Package } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useChatbot } from '../contexts/ChatbotContext';
import { ChatMessage } from '../contexts/ChatbotContext';

export function ChatbotModal() {
  const { messages, isOpen, isLoading, sendMessage, closeChatbot, isHuggingFaceEnabled } = useChatbot();
  const navigate = useNavigate();
  const [inputMessage, setInputMessage] = useState('');
  const [isMinimized, setIsMinimized] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [messageReactions, setMessageReactions] = useState<{ [key: string]: string[] }>({});
  const [showSuggestions, setShowSuggestions] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isOpen && !isMinimized) {
      inputRef.current?.focus();
    }
  }, [isOpen, isMinimized]);

  const handleSendMessage = () => {
    if (inputMessage.trim()) {
      // Show typing indicator
      setIsTyping(true);
      
      // Send message
      sendMessage(inputMessage);
      setInputMessage('');
      setShowSuggestions(false);
      
      // Hide typing indicator after a delay
      setTimeout(() => {
        setIsTyping(false);
      }, 1000 + Math.random() * 2000);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputMessage(value);
    
    // Show suggestions when typing
    if (value.length > 2) {
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
    
    // Clear existing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
    
    // Set new timeout for typing indicator
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
    }, 1000);
  };

  const handleReaction = (messageId: string, reaction: string) => {
    setMessageReactions(prev => {
      const currentReactions = prev[messageId] || [];
      const newReactions = currentReactions.includes(reaction)
        ? currentReactions.filter(r => r !== reaction)
        : [...currentReactions, reaction];
      
      return {
        ...prev,
        [messageId]: newReactions
      };
    });
  };

  const getSuggestions = () => {
    const suggestions = [
      "Show me Madhubani art",
      "Tell me about artisans",
      "How do I track my order?",
      "What is Craftistry?",
      "Show me products",
      "Help with payment",
      "Shipping information",
      "Return policy"
    ];
    
    return suggestions.filter(suggestion => 
      suggestion.toLowerCase().includes(inputMessage.toLowerCase())
    ).slice(0, 3);
  };

  const formatTime = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const handleQuickReply = (reply: string) => {
    // Handle specific quick reply actions
    switch (reply) {
      case 'Browse Products':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Find Artisans':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Order Help':
        sendMessage('I can help you with your order! What specific help do you need?');
        break;
      case 'About Craftistry':
        sendMessage('Craftistry is an AI-powered marketplace connecting authentic artisans with global buyers. We help preserve traditional crafts while empowering artisans to reach worldwide markets.');
        break;
      case 'Show Madhubani Art':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Show Gond Art':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Show Warli Painting':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Show All Categories':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Meet Our Artisans':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Track My Order':
        navigate('/orders');
        closeChatbot();
        break;
      case 'Show My Orders':
        navigate('/orders');
        closeChatbot();
        break;
      case 'Order Status':
        navigate('/orders');
        closeChatbot();
        break;
      case 'Shipping Info':
        sendMessage('We offer worldwide shipping! Most orders are processed within 1-2 business days and shipped within 3-5 business days. Shipping times vary by location.');
        break;
      case 'Return Policy':
        sendMessage('We offer a 30-day return policy for all products. Items must be in original condition. Please contact support for return instructions.');
        break;
      case 'Payment Help':
        sendMessage('We accept all major credit cards, PayPal, and other secure payment methods. If you\'re having payment issues, please contact our support team.');
        break;
      case 'Contact Us':
        sendMessage('You can contact us through our support email, live chat, or by filling out the contact form on our website. We\'re here to help!');
        break;
      case 'Tell me more':
        sendMessage('I\'d be happy to provide more details! What specific aspect would you like to know more about?');
        break;
      case 'Show me products':
        navigate('/shop');
        closeChatbot();
        break;
      case 'Help with order':
        sendMessage('I can help you with your order! Please let me know what specific assistance you need - tracking, returns, payment, or shipping questions.');
        break;
      case 'Contact support':
        sendMessage('I can help you get in touch with our support team. What issue are you experiencing?');
        break;
      default:
        // For any other quick replies, just send the message
        sendMessage(reply);
    }
  };

  const renderMessage = (message: ChatMessage) => {
    const reactions = messageReactions[message.id] || [];
    
    return (
      <div
        key={message.id}
        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'} mb-4 message-enter`}
      >
        <div className={`flex items-start space-x-2 max-w-[80%] ${
          message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
        }`}>
          {/* Avatar */}
          <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 hover-lift ${
            message.sender === 'user' 
              ? 'bg-orange-100 text-orange-600' 
              : 'bg-gray-100 text-gray-600'
          }`}>
            {message.sender === 'user' ? (
              <User className="w-4 h-4" />
            ) : (
              <Bot className="w-4 h-4" />
            )}
          </div>

          {/* Message Content */}
          <div className={`rounded-2xl px-4 py-2 hover-glow ${
            message.sender === 'user'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-100 text-gray-900'
          }`}>
            <p className="text-sm">{message.text}</p>
            <p className={`text-xs mt-1 ${
              message.sender === 'user' ? 'text-orange-100' : 'text-gray-500'
            }`}>
              {formatTime(message.timestamp)}
            </p>

            {/* Message Reactions */}
            {message.sender === 'bot' && (
              <div className="flex items-center space-x-1 mt-2">
                <button
                  onClick={() => handleReaction(message.id, 'thumbs-up')}
                  className={`p-1 rounded-full transition-colors message-reaction ${
                    reactions.includes('thumbs-up') 
                      ? 'bg-green-100 text-green-600' 
                      : 'hover:bg-gray-200'
                  }`}
                  title="Helpful"
                >
                  <ThumbsUp className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleReaction(message.id, 'thumbs-down')}
                  className={`p-1 rounded-full transition-colors message-reaction ${
                    reactions.includes('thumbs-down') 
                      ? 'bg-red-100 text-red-600' 
                      : 'hover:bg-gray-200'
                  }`}
                  title="Not helpful"
                >
                  <ThumbsDown className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleReaction(message.id, 'heart')}
                  className={`p-1 rounded-full transition-colors message-reaction ${
                    reactions.includes('heart') 
                      ? 'bg-pink-100 text-pink-600' 
                      : 'hover:bg-gray-200'
                  }`}
                  title="Love it"
                >
                  <Heart className="w-3 h-3" />
                </button>
                <button
                  onClick={() => handleReaction(message.id, 'star')}
                  className={`p-1 rounded-full transition-colors message-reaction ${
                    reactions.includes('star') 
                      ? 'bg-yellow-100 text-yellow-600' 
                      : 'hover:bg-gray-200'
                  }`}
                  title="Excellent"
                >
                  <Star className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Quick Replies */}
            {message.quickReplies && message.sender === 'bot' && (
              <div className="mt-3 space-y-2">
                {message.quickReplies.map((reply, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickReply(reply)}
                    className="block w-full text-left text-xs bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg transition-colors hover:scale-105 transform hover-lift"
                  >
                    {reply}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className={`bg-white rounded-2xl shadow-2xl border border-gray-200 transition-all duration-300 animate-bounce-in ${
        isMinimized ? 'w-80 h-16' : 'w-96 h-[600px]'
      }`}>
        {/* Header */}
        <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold">Craftistry Assistant</h3>
              <p className="text-xs text-orange-100">
                {isHuggingFaceEnabled ? 'AI Powered by Hugging Face' : 'Online now'}
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              {isMinimized ? <Maximize2 className="w-4 h-4" /> : <Minimize2 className="w-4 h-4" />}
            </button>
            <button
              onClick={closeChatbot}
              className="p-1 hover:bg-white/20 rounded transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 h-[480px]">
              {messages.map((message) => renderMessage(message))}

              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="w-8 h-8 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-gray-100 text-gray-900 rounded-2xl px-4 py-2">
                      <div className="flex items-center space-x-1">
                        <span className="text-sm text-gray-600">AI is typing</span>
                        <div className="flex space-x-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Loading Indicator */}
              {isLoading && !isTyping && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-2">
                    <div className="w-8 h-8 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center">
                      <Bot className="w-4 h-4" />
                    </div>
                    <div className="bg-gray-100 text-gray-900 rounded-2xl px-4 py-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                        <div className="w-2 h-2 bg-gray-400 rounded-full typing-dot"></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-gray-200 relative">
              {/* Suggestions */}
              {showSuggestions && getSuggestions().length > 0 && (
                <div className="absolute bottom-full left-4 right-4 mb-2 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
                  {getSuggestions().map((suggestion, index) => (
                    <button
                      key={index}
                      onClick={() => {
                        setInputMessage(suggestion);
                        setShowSuggestions(false);
                        handleSendMessage();
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg border-b border-gray-100 last:border-b-0"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
              
              <div className="flex items-center space-x-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={inputMessage}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                  disabled={isLoading}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isLoading}
                  className="bg-orange-600 text-white p-2 rounded-xl hover:bg-orange-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transform"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              
              {/* Quick Action Buttons */}
              <div className="flex items-center justify-center space-x-2 mt-2">
                <button
                  onClick={() => sendMessage("Show me products")}
                  className="flex items-center space-x-1 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <Eye className="w-3 h-3" />
                  <span>Browse</span>
                </button>
                <button
                  onClick={() => sendMessage("Tell me about artisans")}
                  className="flex items-center space-x-1 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>Artisans</span>
                </button>
                <button
                  onClick={() => sendMessage("Show my orders")}
                  className="flex items-center space-x-1 px-3 py-1 text-xs bg-gray-100 hover:bg-gray-200 rounded-full transition-colors"
                >
                  <Package className="w-3 h-3" />
                  <span>Orders</span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
