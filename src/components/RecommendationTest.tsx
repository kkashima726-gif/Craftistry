import React, { useState } from 'react';
import { useRecommendations } from '../contexts/RecommendationContext';
import { recommendationService } from '../services/recommendationService';
import { featuredProducts } from '../data/mockData';

export function RecommendationTest() {
  const { recommendations, recommendationReason, confidence, isLoading } = useRecommendations();
  const [testResults, setTestResults] = useState<any[]>([]);

  const runTests = () => {
    const results = [];

    // Test 1: Basic recommendations
    try {
      const basicRecs = recommendationService.getRecommendations(featuredProducts, {
        viewedProducts: [],
        cartItems: [],
        favoriteProducts: [],
        purchaseHistory: []
      }, 4);
      results.push({
        test: 'Basic Recommendations',
        status: 'PASS',
        count: basicRecs.products.length,
        reason: basicRecs.reason,
        confidence: basicRecs.confidence
      });
    } catch (error) {
      results.push({
        test: 'Basic Recommendations',
        status: 'FAIL',
        error: error.message
      });
    }

    // Test 2: Product-based recommendations
    try {
      const productRecs = recommendationService.getRecommendations(featuredProducts, {
        viewedProducts: [featuredProducts[0].id],
        cartItems: [],
        favoriteProducts: [],
        purchaseHistory: []
      }, 4);
      results.push({
        test: 'Product-based Recommendations',
        status: 'PASS',
        count: productRecs.products.length,
        reason: productRecs.reason,
        confidence: productRecs.confidence
      });
    } catch (error) {
      results.push({
        test: 'Product-based Recommendations',
        status: 'FAIL',
        error: error.message
      });
    }

    // Test 3: Category-based recommendations
    try {
      const categoryRecs = recommendationService.getRecommendations(featuredProducts, {
        viewedProducts: [],
        cartItems: [],
        favoriteProducts: [],
        purchaseHistory: [],
        currentCategory: 'Madhubani Art'
      }, 4);
      results.push({
        test: 'Category-based Recommendations',
        status: 'PASS',
        count: categoryRecs.products.length,
        reason: categoryRecs.reason,
        confidence: categoryRecs.confidence
      });
    } catch (error) {
      results.push({
        test: 'Category-based Recommendations',
        status: 'FAIL',
        error: error.message
      });
    }

    // Test 4: Cart-based recommendations
    try {
      const cartRecs = recommendationService.getRecommendations(featuredProducts, {
        viewedProducts: [],
        cartItems: [featuredProducts[0].id, featuredProducts[1].id],
        favoriteProducts: [],
        purchaseHistory: []
      }, 4);
      results.push({
        test: 'Cart-based Recommendations',
        status: 'PASS',
        count: cartRecs.products.length,
        reason: cartRecs.reason,
        confidence: cartRecs.confidence
      });
    } catch (error) {
      results.push({
        test: 'Cart-based Recommendations',
        status: 'FAIL',
        error: error.message
      });
    }

    setTestResults(results);
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg max-w-4xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Recommendation System Test</h2>
      
      {/* Current State */}
      <div className="mb-6 p-4 bg-gray-50 rounded-lg">
        <h3 className="text-lg font-semibold mb-2">Current State:</h3>
        <p><strong>Loading:</strong> {isLoading ? 'Yes' : 'No'}</p>
        <p><strong>Recommendations Count:</strong> {recommendations.length}</p>
        <p><strong>Reason:</strong> {recommendationReason}</p>
        <p><strong>Confidence:</strong> {confidence}</p>
      </div>

      {/* Test Button */}
      <button
        onClick={runTests}
        className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Run Recommendation Tests
      </button>

      {/* Test Results */}
      {testResults.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-lg font-semibold">Test Results:</h3>
          {testResults.map((result, index) => (
            <div
              key={index}
              className={`p-3 rounded ${
                result.status === 'PASS' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
              }`}
            >
              <div className="font-semibold">
                {result.status} - {result.test}
              </div>
              {result.status === 'PASS' ? (
                <div className="text-sm">
                  <p>Count: {result.count}</p>
                  <p>Reason: {result.reason}</p>
                  <p>Confidence: {result.confidence}</p>
                </div>
              ) : (
                <div className="text-sm">Error: {result.error}</div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Current Recommendations */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold mb-2">Current Recommendations:</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recommendations.map((product) => (
            <div key={product.id} className="border rounded p-2">
              <img
                src={product.images[0]}
                alt={product.title}
                className="w-full h-20 object-cover rounded mb-2"
              />
              <p className="text-sm font-medium truncate">{product.title}</p>
              <p className="text-xs text-gray-600">{product.category}</p>
              <p className="text-sm font-bold">₹{product.price.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
