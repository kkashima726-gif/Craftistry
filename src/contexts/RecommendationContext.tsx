import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Product } from '../types';
import { recommendationService, RecommendationContext as RecContext, RecommendationResult } from '../services/recommendationService';
import { featuredProducts } from '../data/mockData';

interface RecommendationContextType {
  recommendations: Product[];
  recommendationReason: string;
  confidence: number;
  isLoading: boolean;
  updateContext: (context: Partial<RecommendationContext>) => void;
  refreshRecommendations: () => void;
  getRecommendationsForProduct: (product: Product) => Product[];
  getRecommendationsForCategory: (category: string) => Product[];
}

const RecommendationContext = createContext<RecommendationContextType | undefined>(undefined);

export const useRecommendations = () => {
  const context = useContext(RecommendationContext);
  if (context === undefined) {
    throw new Error('useRecommendations must be used within a RecommendationProvider');
  }
  return context;
};

interface RecommendationProviderProps {
  children: ReactNode;
}

export function RecommendationProvider({ children }: RecommendationProviderProps) {
  const [recommendations, setRecommendations] = useState<Product[]>([]);
  const [recommendationReason, setRecommendationReason] = useState<string>('Recommended for you');
  const [confidence, setConfidence] = useState<number>(0.8);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [context, setContext] = useState<RecContext>({
    viewedProducts: [],
    cartItems: [],
    favoriteProducts: [],
    purchaseHistory: []
  });

  const updateContext = (newContext: Partial<RecContext>) => {
    setContext(prev => ({ ...prev, ...newContext }));
  };

  const refreshRecommendations = async () => {
    setIsLoading(true);
    try {
      const result = recommendationService.getRecommendations(featuredProducts, context, 6);
      setRecommendations(result.products);
      setRecommendationReason(result.reason);
      setConfidence(result.confidence);
    } catch (error) {
      console.error('Error fetching recommendations:', error);
      // Fallback to trending products
      const trendingProducts = featuredProducts
        .sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews))
        .slice(0, 6);
      setRecommendations(trendingProducts);
      setRecommendationReason('Trending now');
      setConfidence(0.6);
    } finally {
      setIsLoading(false);
    }
  };

  const getRecommendationsForProduct = (product: Product): Product[] => {
    const productContext: RecContext = {
      ...context,
      viewedProducts: [product.id],
      currentCategory: product.category
    };
    
    const result = recommendationService.getRecommendations(featuredProducts, productContext, 4);
    return result.products;
  };

  const getRecommendationsForCategory = (category: string): Product[] => {
    const categoryContext: RecContext = {
      ...context,
      currentCategory: category
    };
    
    const result = recommendationService.getRecommendations(featuredProducts, categoryContext, 6);
    return result.products;
  };

  // Refresh recommendations when context changes
  useEffect(() => {
    refreshRecommendations();
  }, [context.viewedProducts, context.cartItems, context.favoriteProducts, context.currentCategory]);

  // Initialize with trending products
  useEffect(() => {
    refreshRecommendations();
  }, []);

  const value: RecommendationContextType = {
    recommendations,
    recommendationReason,
    confidence,
    isLoading,
    updateContext,
    refreshRecommendations,
    getRecommendationsForProduct,
    getRecommendationsForCategory
  };

  return (
    <RecommendationContext.Provider value={value}>
      {children}
    </RecommendationContext.Provider>
  );
}
