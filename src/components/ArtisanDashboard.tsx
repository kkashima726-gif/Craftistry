import React, { useState } from 'react';
import { Plus, BarChart3, Package, MessageCircle, Star, TrendingUp, Eye, Heart, DollarSign, Users, Zap, Globe, Camera, Wand2 } from 'lucide-react';

export function ArtisanDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'products' | 'orders' | 'analytics'>('overview');
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  const stats = [
    { label: 'Total Sales', value: '$2,847', change: '+12%', icon: DollarSign, color: 'text-green-600' },
    { label: 'Products Listed', value: '24', change: '+3', icon: Package, color: 'text-blue-600' },
    { label: 'Profile Views', value: '1,248', change: '+18%', icon: Eye, color: 'text-purple-600' },
    { label: 'Favorites', value: '89', change: '+7', icon: Heart, color: 'text-red-600' },
  ];

  const recentOrders = [
    { id: '1', product: 'Hand Block Printed Scarf', customer: 'Sarah M.', amount: '$45', status: 'In Progress' },
    { id: '2', product: 'Ceramic Bowl Set', customer: 'John D.', amount: '$120', status: 'Shipped' },
    { id: '3', product: 'Beaded Necklace', customer: 'Maria L.', amount: '$85', status: 'Completed' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Artisan Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome back, Priya!</p>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowAIAssistant(!showAIAssistant)}
                className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-lg hover:from-purple-700 hover:to-blue-700 transition-colors"
              >
                <Wand2 className="w-4 h-4" />
                <span>AI Assistant</span>
              </button>
              <button className="flex items-center space-x-2 bg-orange-600 text-white px-4 py-2 rounded-lg hover:bg-orange-700 transition-colors">
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <main className="flex-1">
            {/* AI Assistant Banner */}
            {showAIAssistant && (
              <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-2xl p-6 mb-6 border border-purple-200">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                    <Wand2 className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-2">AI Assistant Ready to Help!</h3>
                    <p className="text-sm text-gray-600 mb-4">I can help you with product descriptions, translations, pricing suggestions, and market insights.</p>
                    <div className="flex flex-wrap gap-2">
                      <button className="bg-white border border-purple-200 text-purple-700 px-3 py-1 rounded-lg text-sm hover:bg-purple-50 transition-colors">
                        Generate Product Description
                      </button>
                      <button className="bg-white border border-blue-200 text-blue-700 px-3 py-1 rounded-lg text-sm hover:bg-blue-50 transition-colors">
                        Translate to English
                      </button>
                      <button className="bg-white border border-green-200 text-green-700 px-3 py-1 rounded-lg text-sm hover:bg-green-50 transition-colors">
                        Price Suggestion
                      </button>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowAIAssistant(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ×
                  </button>
                </div>
              </div>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white rounded-2xl p-6 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <span className="text-sm text-green-600 font-medium">{stat.change}</span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Actions */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
              <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className="flex flex-col items-center space-y-2 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <Camera className="w-6 h-6 text-orange-600" />
                  <span className="text-sm font-medium text-gray-900">Add Photos</span>
                </button>
                <button className="flex flex-col items-center space-y-2 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <Globe className="w-6 h-6 text-blue-600" />
                  <span className="text-sm font-medium text-gray-900">Translate</span>
                </button>
                <button className="flex flex-col items-center space-y-2 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                  <span className="text-sm font-medium text-gray-900">Boost Listing</span>
                </button>
                <button className="flex flex-col items-center space-y-2 p-4 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
                  <MessageCircle className="w-6 h-6 text-purple-600" />
                  <span className="text-sm font-medium text-gray-900">Messages</span>
                </button>
              </div>
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">Recent Orders</h3>
                <button className="text-orange-600 text-sm font-medium hover:text-orange-700">
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl">
                    <div>
                      <h4 className="font-medium text-gray-900">{order.product}</h4>
                      <p className="text-sm text-gray-600">Customer: {order.customer}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">{order.amount}</p>
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${
                        order.status === 'Completed' ? 'bg-green-100 text-green-700' :
                        order.status === 'Shipped' ? 'bg-blue-100 text-blue-700' :
                        'bg-orange-100 text-orange-700'
                      }`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>

          {/* Sidebar */}
          <aside className="lg:w-80">
            {/* Profile Card */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <div className="flex items-center mb-4">
                <img
                  src="https://images.pexels.com/photos/3776945/pexels-photo-3776945.jpeg"
                  alt="Priya Sharma"
                  className="w-16 h-16 rounded-full object-cover mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">Priya Sharma</h3>
                  <p className="text-sm text-gray-600">Block Print Artist</p>
                  <div className="flex items-center mt-1">
                    <Star className="w-4 h-4 text-orange-500 fill-current" />
                    <span className="text-sm text-gray-600 ml-1">4.8 Rating</span>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Profile Completeness</span>
                  <span className="text-gray-900 font-medium">85%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-orange-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                </div>
              </div>
              <button className="w-full mt-4 bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition-colors">
                Complete Profile
              </button>
            </div>

            {/* Tips & Insights */}
            <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
              <h3 className="font-semibold text-gray-900 mb-4">AI Insights</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-4 h-4 text-green-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Trending: Scarves</p>
                    <p className="text-xs text-gray-600">Your scarf category is trending up 23% this week</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Users className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Target Market</p>
                    <p className="text-xs text-gray-600">Consider targeting customers in Europe</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                    <Globe className="w-4 h-4 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Translation Ready</p>
                    <p className="text-xs text-gray-600">Your products can reach 5 more languages</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Performance Chart */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-semibold text-gray-900 mb-4">Monthly Performance</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Views</span>
                    <span className="text-gray-900">1,248</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Inquiries</span>
                    <span className="text-gray-900">47</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">Sales</span>
                    <span className="text-gray-900">12</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '40%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}