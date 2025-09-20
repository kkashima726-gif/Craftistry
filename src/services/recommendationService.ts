import { Product } from '../types';

export interface RecommendationContext {
  userId?: string;
  viewedProducts: string[];
  cartItems: string[];
  favoriteProducts: string[];
  purchaseHistory: string[];
  currentCategory?: string;
  searchQuery?: string;
}

export interface RecommendationResult {
  products: Product[];
  reason: string;
  confidence: number;
}

export class RecommendationService {
  private static instance: RecommendationService;
  private userPreferences: Map<string, string[]> = new Map();
  private productSimilarity: Map<string, string[]> = new Map();

  private constructor() {
    this.initializeProductSimilarity();
  }

  public static getInstance(): RecommendationService {
    if (!RecommendationService.instance) {
      RecommendationService.instance = new RecommendationService();
    }
    return RecommendationService.instance;
  }

  private initializeProductSimilarity() {
    // Define product similarity based on categories and features
    this.productSimilarity.set('madhubani', ['gond', 'warli', 'mandana']);
    this.productSimilarity.set('gond', ['madhubani', 'warli', 'pichwai']);
    this.productSimilarity.set('warli', ['gond', 'madhubani', 'mandana']);
    this.productSimilarity.set('mandana', ['madhubani', 'warli', 'pichwai']);
    this.productSimilarity.set('pichwai', ['gond', 'mandana', 'madhubani']);
  }

  public getRecommendations(
    allProducts: Product[],
    context: RecommendationContext,
    limit: number = 6
  ): RecommendationResult {
    const recommendations: Product[] = [];
    let reason = '';
    let confidence = 0;

    // 1. Based on viewed products (collaborative filtering)
    if (context.viewedProducts.length > 0) {
      const viewedRecs = this.getSimilarProducts(allProducts, context.viewedProducts, limit);
      recommendations.push(...viewedRecs);
      reason = 'Based on products you viewed';
      confidence = 0.8;
    }

    // 2. Based on cart items (basket analysis)
    if (context.cartItems.length > 0 && recommendations.length < limit) {
      const cartRecs = this.getComplementaryProducts(allProducts, context.cartItems, limit - recommendations.length);
      recommendations.push(...cartRecs);
      reason = 'Frequently bought together';
      confidence = 0.9;
    }

    // 3. Based on favorite products
    if (context.favoriteProducts.length > 0 && recommendations.length < limit) {
      const favoriteRecs = this.getSimilarProducts(allProducts, context.favoriteProducts, limit - recommendations.length);
      recommendations.push(...favoriteRecs);
      reason = 'Similar to your favorites';
      confidence = 0.85;
    }

    // 4. Based on current category
    if (context.currentCategory && recommendations.length < limit) {
      const categoryRecs = this.getCategoryRecommendations(allProducts, context.currentCategory, limit - recommendations.length);
      recommendations.push(...categoryRecs);
      reason = 'Popular in this category';
      confidence = 0.7;
    }

    // 5. Trending/popular products (fallback)
    if (recommendations.length < limit) {
      const trendingRecs = this.getTrendingProducts(allProducts, limit - recommendations.length);
      recommendations.push(...trendingRecs);
      reason = 'Trending now';
      confidence = 0.6;
    }

    // Remove duplicates and limit results
    const uniqueRecommendations = this.removeDuplicates(recommendations).slice(0, limit);

    return {
      products: uniqueRecommendations,
      reason: reason || 'Recommended for you',
      confidence: confidence
    };
  }

  private getSimilarProducts(allProducts: Product[], productIds: string[], limit: number): Product[] {
    const recommendations: Product[] = [];
    const viewedProducts = allProducts.filter(p => productIds.includes(p.id));
    
    for (const product of viewedProducts) {
      const category = product.category.toLowerCase();
      const similarCategories = this.productSimilarity.get(category) || [];
      
      const similarProducts = allProducts.filter(p => 
        p.id !== product.id && 
        !productIds.includes(p.id) &&
        (similarCategories.some(cat => p.category.toLowerCase().includes(cat)) ||
         p.category.toLowerCase() === category)
      );
      
      recommendations.push(...similarProducts.slice(0, 2));
    }
    
    return this.shuffleArray(recommendations).slice(0, limit);
  }

  private getComplementaryProducts(allProducts: Product[], cartItemIds: string[], limit: number): Product[] {
    const recommendations: Product[] = [];
    const cartProducts = allProducts.filter(p => cartItemIds.includes(p.id));
    
    // Find products from different categories that complement cart items
    const cartCategories = cartProducts.map(p => p.category.toLowerCase());
    
    const complementaryProducts = allProducts.filter(p => 
      !cartItemIds.includes(p.id) &&
      !cartCategories.includes(p.category.toLowerCase()) &&
      p.price <= Math.max(...cartProducts.map(p => p.price)) * 1.5 // Similar price range
    );
    
    recommendations.push(...this.shuffleArray(complementaryProducts).slice(0, limit));
    
    return recommendations;
  }

  private getCategoryRecommendations(allProducts: Product[], category: string, limit: number): Product[] {
    const categoryProducts = allProducts.filter(p => 
      p.category.toLowerCase().includes(category.toLowerCase())
    );
    
    // Sort by rating and price to get best value products
    return categoryProducts
      .sort((a, b) => (b.rating * b.reviews) - (a.rating * a.reviews))
      .slice(0, limit);
  }

  private getTrendingProducts(allProducts: Product[], limit: number): Product[] {
    // Sort by rating, reviews, and recency
    return allProducts
      .sort((a, b) => {
        const scoreA = (a.rating * a.reviews) + (a.price / 1000);
        const scoreB = (b.rating * b.reviews) + (b.price / 1000);
        return scoreB - scoreA;
      })
      .slice(0, limit);
  }

  private removeDuplicates(products: Product[]): Product[] {
    const seen = new Set<string>();
    return products.filter(product => {
      if (seen.has(product.id)) {
        return false;
      }
      seen.add(product.id);
      return true;
    });
  }

  private shuffleArray<T>(array: T[]): T[] {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }

  public updateUserPreferences(userId: string, preferences: string[]) {
    this.userPreferences.set(userId, preferences);
  }

  public getPersonalizedRecommendations(
    allProducts: Product[],
    userId: string,
    limit: number = 6
  ): RecommendationResult {
    const userPrefs = this.userPreferences.get(userId) || [];
    const context: RecommendationContext = {
      userId,
      viewedProducts: [],
      cartItems: [],
      favoriteProducts: userPrefs,
      purchaseHistory: []
    };

    return this.getRecommendations(allProducts, context, limit);
  }

  public getRecommendationReason(products: Product[], context: RecommendationContext): string {
    if (context.viewedProducts.length > 0) {
      return 'Based on products you viewed';
    }
    if (context.cartItems.length > 0) {
      return 'Frequently bought together';
    }
    if (context.favoriteProducts.length > 0) {
      return 'Similar to your favorites';
    }
    if (context.currentCategory) {
      return 'Popular in this category';
    }
    return 'Recommended for you';
  }
}

export const recommendationService = RecommendationService.getInstance();
