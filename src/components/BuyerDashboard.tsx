import React, { useState } from 'react';
import { Search, Filter, Heart, Star, MapPin, Clock, Truck } from 'lucide-react';
import { categories, featuredProducts, featuredArtisans } from '../data/mockData';
import { ProductDetailModal } from './ProductDetailModal';
import { Toast } from './Toast';
import { RecommendationSection } from './RecommendationSection';
import { useCart } from '../contexts/CartContext';
import { Product } from '../types';

export function BuyerDashboard() {
  const { addToCart, isInCart } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [favoriteProducts, setFavoriteProducts] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Filter products based on selected category and search query
  const filteredProducts = featuredProducts.filter((product) => {
    const matchesCategory = selectedCategory === 'all' || 
      categories.find(cat => cat.id === selectedCategory)?.name === product.category;
    
    const matchesSearch = searchQuery === '' || 
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.artisanName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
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
    setToastMessage(`${product.title} added to cart!`);
    setShowToast(true);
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
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Discover Authentic Handcrafted Treasures
          </h1>
          <p className="text-lg text-orange-100 max-w-2xl">
            Support local artisans and find unique, handmade items with stories behind them
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Filter by Art Type</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`w-full text-left px-3 py-3 rounded-lg text-sm transition-all duration-200 flex justify-between items-center ${
                    selectedCategory === 'all'
                      ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 border border-orange-200 dark:border-orange-700 shadow-sm'
                      : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                  }`}
                >
                  <span className="font-medium">All Categories</span>
                  <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-full">
                    {featuredProducts.length}
                  </span>
                </button>
                {categories.map((category) => {
                  const productCount = featuredProducts.filter(p => p.category === category.name).length;
                  return (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`w-full text-left px-3 py-3 rounded-lg text-sm transition-all duration-200 flex justify-between items-center ${
                        selectedCategory === category.id
                          ? 'bg-orange-100 text-orange-700 border border-orange-200 shadow-sm'
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      <span className="font-medium">{category.name}</span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        selectedCategory === category.id 
                          ? 'bg-orange-200 text-orange-800' 
                          : 'bg-gray-100 text-gray-600'
                      }`}>
                        {productCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Artisan Spotlight */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mt-6">
              <h3 className="font-semibold text-gray-900 mb-4">Artisan Spotlight</h3>
              <div className="space-y-4">
                {featuredArtisans.slice(0, 1).map((artisan) => (
                  <div key={artisan.id}>
                    <div className="flex items-center mb-3">
                      <img
                        src={artisan.profileImage}
                        alt={artisan.name}
                        className="w-12 h-12 rounded-full object-cover mr-3"
                      />
                      <div>
                        <h4 className="font-medium text-gray-900 text-sm">{artisan.name}</h4>
                        <p className="text-xs text-gray-600 flex items-center">
                          <MapPin className="w-3 h-3 mr-1" />
                          {artisan.location}
                        </p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-600 mb-3">{artisan.story}</p>
                    <button className="w-full bg-orange-600 text-white py-2 px-3 rounded-lg text-sm hover:bg-orange-700 transition-colors">
                      View Profile
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1">
            {/* Search and Filters */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search by item, artisan, or location..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                  />
                </div>
                <button className="flex items-center space-x-2 px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-50 transition-colors">
                  <Filter className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">Filters</span>
                </button>
              </div>
            </div>

            {/* Results Summary */}
            <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">
                    {filteredProducts.length} {filteredProducts.length === 1 ? 'Product' : 'Products'} Found
                  </h3>
                  <p className="text-sm text-gray-600">
                    {selectedCategory === 'all' ? 'All categories' : categories.find(cat => cat.id === selectedCategory)?.name}
                    {searchQuery && ` • "${searchQuery}"`}
                  </p>
                </div>
                {(selectedCategory !== 'all' || searchQuery) && (
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="text-orange-600 text-sm font-medium hover:text-orange-700"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            </div>

            {/* AI Recommendations Banner */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 mb-6 border border-blue-100">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Star className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-medium text-gray-900">AI-Curated for You</h3>
                  <p className="text-sm text-gray-600">Based on your browsing history and preferences</p>
                </div>
              </div>
            </div>

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
                {filteredProducts.map((product) => (
                  <div 
                    key={product.id} 
                    className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow cursor-pointer"
                    onClick={() => handleProductClick(product)}
                  >
                    <div className="relative aspect-square">
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-full h-full object-cover"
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
                      {product.customizable && (
                        <div className="absolute top-4 left-4">
                          <span className="bg-green-500 text-white text-xs px-2 py-1 rounded-full">
                            Customizable
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-orange-600 font-medium">{product.category}</span>
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <Star className="w-4 h-4 text-orange-500 fill-current" />
                          <span>{product.rating}</span>
                          <span>({product.reviews})</span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-gray-900 mb-2">{product.title}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                      
                      <div className="flex items-center justify-between mb-4">
                        <span className="text-sm text-gray-500">by {product.artisanName}</span>
                        <div className="flex items-center space-x-1 text-sm text-gray-500">
                          <Clock className="w-3 h-3" />
                          <span>{product.craftingTime}</span>
                        </div>
                      </div>

                      {/* Features */}
                      {product.features && product.features.length > 0 && (
                        <div className="mb-3">
                          <div className="flex flex-wrap gap-1">
                            {product.features.slice(0, 3).map((feature, idx) => (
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
                      <div className="flex space-x-2">
                        <button 
                          className="px-4 py-2 border border-orange-600 text-orange-600 rounded-lg hover:bg-orange-50 transition-colors text-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleProductClick(product);
                          }}
                        >
                          View Details
                        </button>
                        <button 
                          className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors text-sm flex items-center space-x-1"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleAddToCart(product);
                          }}
                        >
                          <span>Add to Cart</span>
                        </button>
                      </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-12 h-12 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-4">
                  {searchQuery ? 
                    `No products match your search "${searchQuery}"` : 
                    `No products found in ${selectedCategory === 'all' ? 'all categories' : categories.find(cat => cat.id === selectedCategory)?.name}`
                  }
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}

            {/* Load More */}
            <div className="text-center">
              <button className="bg-white border border-gray-300 text-gray-700 px-8 py-3 rounded-xl hover:bg-gray-50 transition-colors">
                Load More Products
              </button>
            </div>
          </main>
        </div>
      </div>

      {/* Product Detail Modal */}
      <ProductDetailModal
        product={selectedProduct}
        isOpen={isProductModalOpen}
        onClose={handleCloseModal}
        onToggleFavorite={handleToggleFavorite}
        favoriteProducts={favoriteProducts}
        onProductClick={handleProductClick}
      />

      {/* Toast Notification */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        type="success"
      />
      
      {/* Recommendation Section */}
      <RecommendationSection
        title="You Might Also Like"
        subtitle="Discover more handcrafted treasures based on your interests"
        onProductClick={handleProductClick}
        onToggleFavorite={handleToggleFavorite}
        favoriteProducts={favoriteProducts}
        limit={6}
      />
    </div>
  );
}