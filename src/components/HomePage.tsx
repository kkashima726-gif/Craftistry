import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, Globe, Shield, Users, Zap, Heart, MessageCircle, ShoppingCart, Plus } from 'lucide-react';
import { featuredArtisans, featuredProducts } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useChatbot } from '../contexts/ChatbotContext';
import { CraftistryLogo } from './CraftistryLogo';
import { ProductDetailModal } from './ProductDetailModal';
import { Toast } from './Toast';
import { RecommendationSection } from './RecommendationSection';
import { DarkModeDebug } from './DarkModeDebug';
import { Product } from '../types';

interface HomePageProps {}

export function HomePage({}: HomePageProps) {
  const { user } = useAuth();
  const { addToCart } = useCart();
  const { openChatbot } = useChatbot();
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [favoriteProducts, setFavoriteProducts] = useState<Set<string>>(new Set());
  const [toast, setToast] = useState<{ message: string; isVisible: boolean; type: 'success' | 'error' | 'info' }>({
    message: '',
    isVisible: false,
    type: 'success'
  });

  // Handle product selection
  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setIsProductModalOpen(true);
  };

  // Handle modal close
  const handleCloseModal = () => {
    setIsProductModalOpen(false);
    setSelectedProduct(null);
  };

  // Handle add to cart
  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setToast({
      message: `${product.title} added to cart!`,
      isVisible: true,
      type: 'success'
    });
  };

  // Handle buy now
  const handleBuyNow = (product: Product) => {
    addToCart(product);
    setToast({
      message: `${product.title} added to cart! Redirecting to shop...`,
      isVisible: true,
      type: 'success'
    });
    setTimeout(() => {
      navigate('/shop');
    }, 1500);
  };

  // Handle toggle favorite
  const handleToggleFavorite = (productId: string) => {
    setFavoriteProducts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-16 pb-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex justify-center mb-8">
              <div className="flex items-center space-x-4 bg-white dark:bg-gray-800 px-6 py-3 rounded-full shadow-lg">
                <CraftistryLogo size="md" />
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">AI-Powered Artisan Marketplace</span>
                </div>
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              {user ? (
                <>
                  Welcome back, <span className="text-orange-600">{user.user_metadata?.name || 'Artisan'}</span>!<br />
                  Ready to <span className="text-amber-600">create</span> or <span className="text-amber-600">discover</span>?
                </>
              ) : (
                <>
                  Connect <span className="text-orange-600">Authentic</span> Crafts<br />
                  with <span className="text-amber-600">Global</span> Buyers
                </>
              )}
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto mb-12">
              {user 
                ? "Continue your journey of creating authentic crafts or discovering unique handmade treasures from talented artisans worldwide."
                : "Empowering local artisans with AI-driven tools to reach worldwide markets while helping buyers discover genuine handcrafted treasures."
              }
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop"
                className="bg-orange-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-700 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center space-x-2"
              >
                <span>{user ? 'Browse Products' : 'Discover Authentic Crafts'}</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                to="/sell"
                className="bg-white dark:bg-gray-800 text-orange-600 dark:text-orange-400 border-2 border-orange-600 dark:border-orange-400 px-8 py-4 rounded-xl font-semibold hover:bg-orange-50 dark:hover:bg-orange-900/20 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                {user ? 'Go to Dashboard' : 'Start Selling Your Crafts'}
              </Link>
              <button
                onClick={openChatbot}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Ask AI Assistant</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Breaking Down Barriers with AI
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Our platform solves the key challenges artisans face when selling online
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">AI-Powered Setup</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Intelligent assistance to create your shop and product listings without technical knowledge.</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center mb-4">
                <Globe className="w-6 h-6 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Multi-Language Support</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Automatic translation of product descriptions to reach global customers.</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-violet-50 dark:from-purple-900/20 dark:to-violet-900/20 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Smart Discovery</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Advanced algorithms help customers find authentic artisan products easily.</p>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 rounded-xl flex items-center justify-center mb-4">
                <Shield className="w-6 h-6 text-orange-600 dark:text-orange-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Trust & Authenticity</h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm">Verified artisan profiles and authentic craft certifications build customer trust.</p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-2xl">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Assistant</h3>
              <p className="text-gray-600 text-sm">Get instant help with products, orders, and artisan information through our intelligent chatbot.</p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Section */}
      <section className="py-20 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl p-8 shadow-xl">
            <div className="w-20 h-20 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageCircle className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Your AI Assistant
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
              Get instant help with finding products, learning about artisans, managing orders, or answering any questions about Craftistry. Our intelligent assistant is here to help you 24/7!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={openChatbot}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg flex items-center justify-center space-x-2"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Start Chatting Now</span>
              </button>
              <Link
                to="/shop"
                className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-xl font-semibold hover:bg-purple-50 transform hover:scale-105 transition-all duration-200 shadow-lg"
              >
                Browse Products
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Artisans */}
      <section className="py-20 bg-gradient-to-r from-orange-50 to-amber-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Featured Artisans
            </h2>
            <p className="text-lg text-gray-600">
              Discover the stories behind authentic handcrafted items
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredArtisans.map((artisan) => (
              <div key={artisan.id} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <img
                    src={artisan.profileImage}
                    alt={artisan.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <h3 className="font-semibold text-gray-900">{artisan.name}</h3>
                    <p className="text-sm text-gray-600">{artisan.location}</p>
                    <div className="flex items-center mt-1">
                      <span className="text-orange-500 text-sm">★</span>
                      <span className="text-sm text-gray-600 ml-1">{artisan.rating}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">{artisan.story}</p>
                <div className="flex flex-wrap gap-2">
                  {artisan.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Handcrafted Items
            </h2>
            <p className="text-lg text-gray-600">
              Authentic crafts from talented artisans around the world
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div 
                key={product.id} 
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
                onClick={() => handleProductClick(product)}
              >
                <div className="aspect-square overflow-hidden relative">
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <button 
                    className={`absolute top-4 right-4 w-8 h-8 backdrop-blur rounded-full flex items-center justify-center transition-colors ${
                      favoriteProducts.has(product.id)
                        ? 'bg-red-100 text-red-600'
                        : 'bg-white/80 text-gray-600 hover:bg-white'
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFavorite(product.id);
                    }}
                  >
                    <Heart className={`w-4 h-4 ${favoriteProducts.has(product.id) ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-orange-600 font-medium">{product.category}</span>
                    <span className="text-sm text-gray-500">by {product.artisanName}</span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{product.title}</h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
                  
                  {/* Features */}
                  {product.features && product.features.length > 0 && (
                    <div className="mb-3">
                      <div className="flex flex-wrap gap-1">
                        {product.features.slice(0, 2).map((feature, idx) => (
                          <span
                            key={idx}
                            className="bg-orange-100 text-orange-700 text-xs px-2 py-1 rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
                    <div className="flex items-center space-x-1">
                      <span className="text-orange-500">★</span>
                      <span className="text-sm text-gray-600">{product.rating} ({product.reviews})</span>
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex items-center space-x-2 mt-4">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleAddToCart(product);
                      }}
                      className="flex-1 flex items-center justify-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleBuyNow(product);
                      }}
                      className="flex-1 flex items-center justify-center space-x-2 bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Buy Now</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop"
              className="bg-orange-600 text-white px-8 py-3 rounded-xl font-semibold hover:bg-orange-700 transition-colors"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Recommendation Section */}
      <RecommendationSection
        title="Recommended for You"
        subtitle="Discover handcrafted treasures tailored to your taste"
        onProductClick={handleProductClick}
        onToggleFavorite={handleToggleFavorite}
        favoriteProducts={favoriteProducts}
        limit={6}
      />

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-orange-600 to-amber-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Connect with Global Markets?
          </h2>
          <p className="text-xl text-orange-100 mb-8">
            Join thousands of artisans and buyers creating meaningful connections through authentic crafts
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/sell"
              className="bg-white text-orange-600 px-8 py-4 rounded-xl font-semibold hover:bg-orange-50 transition-colors"
            >
              Start Selling Today
            </Link>
            <Link
              to="/shop"
              className="bg-orange-700 text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-800 transition-colors"
            >
              Explore Marketplace
            </Link>
          </div>
        </div>
      </section>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={handleCloseModal}
        onToggleFavorite={handleToggleFavorite}
        favoriteProducts={favoriteProducts}
        onProductClick={handleProductClick}
      />
      
      {/* Floating Chatbot Button */}
      <div className="fixed bottom-6 left-6 z-40">
        <button
          onClick={openChatbot}
          className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-4 rounded-full shadow-2xl hover:from-purple-700 hover:to-pink-700 transform hover:scale-110 transition-all duration-300 animate-pulse"
          title="Ask AI Assistant"
        >
          <MessageCircle className="w-6 h-6" />
        </button>
      </div>
      
      {/* Toast Notification */}
      <Toast
        message={toast.message}
        isVisible={toast.isVisible}
        onClose={() => setToast(prev => ({ ...prev, isVisible: false }))}
        type={toast.type}
      />
      
      {/* Dark Mode Debug */}
      <DarkModeDebug />
    </div>
  );
}