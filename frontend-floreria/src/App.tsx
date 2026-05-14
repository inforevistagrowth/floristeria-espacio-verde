/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Header from './components/Header';
import Footer from './components/Footer';
import CollectionsPage from './pages/CollectionsPage';
import HomePage from './pages/HomePage';
import ProductDetailsPage from './pages/ProductDetailsPage';
import CheckoutPage from './pages/CheckoutPage';
import ConfirmationPage from './pages/ConfirmationPage';
import { Product } from './constants';
import CartDrawer from './components/CartDrawer';
import AuthModal from './components/AuthModal';
import CustomerProfile from './components/CustomerProfile';
import { supabase } from './lib/supabase';
import { useEffect } from 'react';
import { formatCLP } from './lib/format';

enum View {
  HOME = 'HOME',
  COLLECTIONS = 'COLLECTIONS',
  PRODUCT_DETAILS = 'PRODUCT_DETAILS',
  CHECKOUT = 'CHECKOUT',
  CONFIRMATION = 'CONFIRMATION',
  PROFILE = 'PROFILE',
}

export default function App() {
  const [view, setView] = useState<View>(View.HOME);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [customerEmail, setCustomerEmail] = useState("");
  const [dbProducts, setDbProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select(`
          *,
          categories (
            name
          )
        `)
        .eq('is_active', true);

      if (data) {
        const mapped: Product[] = data.map(p => ({
          id: p.id,
          name: p.name,
          price: Number(p.price),
          category: p.categories?.name || 'Sin Categoría',
          description: p.description || '',
          image: p.image_url || 'https://images.unsplash.com/photo-1582794543139-8ac9cb0f7b11?auto=format&fit=crop&q=80&w=800'
        }));
        setDbProducts(mapped);
      }
      setLoading(false);
    }

    // Auth listener
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session) {
        setIsLoggedIn(true);
        setCustomerEmail(session.user.email || "");
        setIsAuthOpen(false);
      } else if (event === 'SIGNED_OUT') {
        setIsLoggedIn(false);
        setCustomerEmail("");
      }
    });

    // Check initial session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        setIsLoggedIn(true);
        setCustomerEmail(session.user.email || "");
      }
    });

    loadData();

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setView(View.PRODUCT_DETAILS);
    window.scrollTo(0, 0);
  };

  const handleAddToCart = (product?: Product) => {
    const toAdd = product || selectedProduct;
    if (toAdd) {
      setCart(prev => [...prev, toAdd]);
      if (!product) {
        setView(View.CHECKOUT);
        window.scrollTo(0, 0);
      } else {
        setIsCartOpen(true);
      }
    }
  };

  const handleRemoveFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const handleNavigate = (newView: string) => {
    setView(newView as View);
    window.scrollTo(0, 0);
  };

  const handleCompletePurchase = () => {
    setView(View.CONFIRMATION);
    window.scrollTo(0, 0);
  };

  const handleOpenAuth = () => {
    if (isLoggedIn) {
      setView(View.PROFILE);
    } else {
      setIsAuthOpen(true);
    }
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setView(View.HOME);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        onNavigate={handleNavigate} 
        activePage={view} 
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={handleOpenAuth}
        cartCount={cart.length}
        onProductClick={handleProductClick}
        products={dbProducts}
      />
      
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={() => {
          setView(View.CHECKOUT);
          window.scrollTo(0, 0);
        }}
      />

      <AuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
      />
      
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          {view === View.HOME && (
            <HomePage 
              onExplore={() => setView(View.COLLECTIONS)}
              onProductClick={handleProductClick}
              products={dbProducts}
              loading={loading}
            />
          )}

          {view === View.COLLECTIONS && (
            <CollectionsPage 
              onProductClick={handleProductClick} 
              products={dbProducts}
              loading={loading}
            />
          )}

          {view === View.PROFILE && (
            <CustomerProfile 
              onLogout={handleLogout}
              customerEmail={customerEmail}
            />
          )}

          {view === View.PRODUCT_DETAILS && selectedProduct && (
            <ProductDetailsPage 
              product={selectedProduct} 
              onAddToCart={() => handleAddToCart()}
            />
          )}

          {view === View.CHECKOUT && (
            <CheckoutPage 
              cart={cart}
              onBack={() => setView(View.COLLECTIONS)}
              onComplete={handleCompletePurchase}
              onAddToCart={handleAddToCart}
              isLoggedIn={isLoggedIn}
              customerEmail={customerEmail}
            />
          )}

          {view === View.CONFIRMATION && (
            <ConfirmationPage 
              cart={cart} 
            />
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </div>
  );
}
