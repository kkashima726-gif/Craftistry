import React from 'react';
import { Heart, ShoppingCart, Plus, Star, ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { useCart } from '../contexts/CartContext';
import { useRecommendations } from '../contexts/RecommendationContext';

interface ProductRecommendationsProps {
  product: Product;
  onProductClick?: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
  favoriteProducts?: Set<string>;
}

export function ProductRecommendations({
  product,
  onProductClick,
  onToggleFavorite,
  favoriteProducts = new Set()
}: ProductRecommendationsProps) {
  const { getRecommendationsForProduct } = useRecommendations();
  const { addToCart } = useCart();

  const recommendations = getRecommendationsForProduct(product);

  const handleAddToCart = (recProduct: Product) => {
    addToCart(recProduct);
  };

  const handleProductClick = (recProduct: Product) => {
    if (onProductClick) {
      onProductClick(recProduct);
    }
  };

  const handleToggleFavorite = (productId: string) => {
    if (onToggleFavorite) {
      onToggleFavorite(productId);
    }
  };

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-gray-900">You might also like</h3>
          <p className="text-sm text-gray-600">Similar to {product.title}</p>
        </div>
        <button className="flex items-center space-x-1 text-orange-600 hover:text-orange-700 transition-colors">
          <span className="text-sm font-medium">View all</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {recommendations.map((recProduct) => (
          <div
            key={recProduct.id}
            className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer group"
            onClick={() => handleProductClick(recProduct)}
          >
            <div className="aspect-square overflow-hidden rounded-t-lg relative">
              <img
                src={recProduct.images[0]}
                alt={recProduct.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleToggleFavorite(recProduct.id);
                }}
                className={`absolute top-2 right-2 w-7 h-7 backdrop-blur rounded-full flex items-center justify-center transition-colors ${
                  favoriteProducts.has(recProduct.id)
                    ? 'bg-red-100 text-red-600'
                    : 'bg-white/80 text-gray-600 hover:bg-white'
                }`}
              >
                <Heart className={`w-3 h-3 ${favoriteProducts.has(recProduct.id) ? 'fill-current' : ''}`} />
              </button>
            </div>
            
            <div className="p-3">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-orange-600 font-medium">{recProduct.category}</span>
                <div className="flex items-center space-x-1">
                  <Star className="w-3 h-3 text-orange-500 fill-current" />
                  <span className="text-xs text-gray-600">{recProduct.rating}</span>
                </div>
              </div>
              
              <h4 className="font-medium text-gray-900 mb-1 line-clamp-2 group-hover:text-orange-600 transition-colors text-sm">
                {recProduct.title}
              </h4>
              
              <p className="text-gray-600 text-xs mb-2 line-clamp-1">
                by {recProduct.artisanName}
              </p>
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-gray-900">
                  ₹{recProduct.price.toLocaleString()}
                </span>
                <span className="text-xs text-gray-500">
                  {recProduct.reviews} reviews
                </span>
              </div>
              
              <div className="flex items-center space-x-1">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(recProduct);
                  }}
                  className="flex-1 flex items-center justify-center space-x-1 bg-orange-600 text-white px-2 py-1.5 rounded text-xs hover:bg-orange-700 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                  <span>Add</span>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleAddToCart(recProduct);
                  }}
                  className="flex items-center justify-center bg-gray-100 text-gray-700 px-2 py-1.5 rounded hover:bg-gray-200 transition-colors"
                >
                  <ShoppingCart className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
