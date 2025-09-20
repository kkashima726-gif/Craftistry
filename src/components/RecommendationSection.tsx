import React from 'react';
import { Heart, ShoppingCart, Plus, Star, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { useRecommendations } from '../contexts/RecommendationContext';

interface RecommendationSectionProps {
  title?: string;
  subtitle?: string;
  showReason?: boolean;
  limit?: number;
  onProductClick?: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
  favoriteProducts?: Set<string>;
}

export function RecommendationSection({
  title = "Recommended for You",
  subtitle,
  showReason = true,
  limit = 6,
  onProductClick,
  onToggleFavorite,
  favoriteProducts = new Set()
}: RecommendationSectionProps) {
  const { recommendations, recommendationReason, isLoading } = useRecommendations();
  const { addToCart } = useCart();

  const handleAddToCart = (product: Product) => {
    addToCart(product);
  };

  const handleProductClick = (product: Product) => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  const handleToggleFavorite = (productId: string) => {
    if (onToggleFavorite) {
      onToggleFavorite(productId);
    }
  };

  if (isLoading) {
    return (
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">{title}</h2>
            {subtitle && <p className="text-gray-600">{subtitle}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {Array.from({ length: limit }).map((_, index) => (
              <div key={index} className="bg-white rounded-lg shadow-sm p-4 animate-pulse">
                <div className="aspect-square bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                <div className="h-3 bg-gray-200 rounded mb-2"></div>
                <div className="h-6 bg-gray-200 rounded"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-orange-500" />
            <h2 className="text-3xl font-bold text-gray-900">{title}</h2>
          </div>
          {subtitle && <p className="text-gray-600 mb-2">{subtitle}</p>}
          {showReason && (
            <p className="text-sm text-orange-600 font-medium">
              {recommendationReason}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {recommendations.slice(0, limit).map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
              onClick={() => handleProductClick(product)}
            >
              <div className="aspect-square overflow-hidden rounded-t-lg relative">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleFavorite(product.id);
                  }}
                  className={`absolute top-2 right-2 w-8 h-8 backdrop-blur rounded-full flex items-center justify-center transition-colors ${
                    favoriteProducts.has(product.id)
                      ? 'bg-red-100 text-red-600'
                      : 'bg-white/80 text-gray-600 hover:bg-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favoriteProducts.has(product.id) ? 'fill-current' : ''}`} />
                </button>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs text-orange-600 font-medium">{product.category}</span>
                  <div className="flex items-center space-x-1">
                    <Star className="w-3 h-3 text-orange-500 fill-current" />
                    <span className="text-xs text-gray-600">{product.rating}</span>
                  </div>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-orange-600 transition-colors">
                  {product.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  by {product.artisanName}
                </p>
                
                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-gray-900">
                    ₹{product.price.toLocaleString()}
                  </span>
                  <span className="text-xs text-gray-500">
                    {product.reviews} reviews
                  </span>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    className="flex-1 flex items-center justify-center space-x-1 bg-orange-600 text-white px-3 py-2 rounded-lg hover:bg-orange-700 transition-colors text-sm"
                  >
                    <Plus className="w-3 h-3" />
                    <span>Add</span>
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleAddToCart(product);
                    }}
                    className="flex items-center justify-center bg-gray-100 text-gray-700 px-3 py-2 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <ShoppingCart className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
