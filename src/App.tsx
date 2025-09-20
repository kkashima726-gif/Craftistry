import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './components/HomePage';
import { BuyerDashboard } from './components/BuyerDashboard';
import { ArtisanDashboard } from './components/ArtisanDashboard';
import { OrdersPage } from './components/OrdersPage';
import { NotFound } from './components/NotFound';
import { RecommendationTest } from './components/RecommendationTest';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ChatbotProvider } from './contexts/ChatbotContext';
import { RecommendationProvider } from './contexts/RecommendationContext';
import { ThemeProvider } from './contexts/ThemeContext';
import { ChatbotModal } from './components/ChatbotModal';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <ChatbotProvider>
            <RecommendationProvider>
              <Router>
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<HomePage />} />
                  <Route path="shop" element={<BuyerDashboard />} />
                  <Route path="sell" element={<ArtisanDashboard />} />
                  <Route path="orders" element={<OrdersPage />} />
                  <Route path="marketplace" element={<BuyerDashboard />} />
                  <Route path="dashboard" element={<ArtisanDashboard />} />
                  <Route path="test-recommendations" element={<RecommendationTest />} />
                </Route>
                <Route path="*" element={<NotFound />} />
              </Routes>
              
              {/* Chatbot Modal */}
              <ChatbotModal />
              </Router>
            </RecommendationProvider>
          </ChatbotProvider>
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;