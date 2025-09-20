import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../components/Header';
import { CartModal } from '../components/CartModal';
import { Breadcrumb } from '../components/Breadcrumb';

export function Layout() {
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [favoriteProducts, setFavoriteProducts] = useState<Set<string>>(new Set());

  const handleCartClick = () => {
    setIsCartModalOpen(true);
  };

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
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
      <Header onCartClick={handleCartClick} />
      <Breadcrumb />
      <main>
        <Outlet />
      </main>
      
      {/* Cart Modal */}
      <CartModal
        isOpen={isCartModalOpen}
        onClose={() => setIsCartModalOpen(false)}
        onToggleFavorite={handleToggleFavorite}
        favoriteProducts={favoriteProducts}
      />
    </div>
  );
}
