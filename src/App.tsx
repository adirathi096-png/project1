import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { SpecialOfferSection } from './components/SpecialOfferSection';
import { MenuSection } from './components/MenuSection';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';
import { Toast } from './components/Toast';
import { useCart } from './lib/useCart';

function App() {
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: '' });
  const {
    cart,
    addToCart,
    updateQuantity,
    removeItem,
    cartCount,
    cartTotal,
  } = useCart();

  const handleAddToCart = async (item: {
    menu_item_id?: string;
    special_offer_id?: string;
    item_name: string;
    item_price: number;
  }) => {
    await addToCart(item);
    setToast({ show: true, message: `${item.item_name} added to cart` });
  };

  const handleCheckout = () => {
    setToast({ show: true, message: 'Order placed! We will contact you shortly.' });
    setCartOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-white">
      <Navbar cartCount={cartCount} onCartClick={() => setCartOpen(true)} />
      <main>
        <Hero />
        <Features />
        <SpecialOfferSection onAddToCart={handleAddToCart} />
        <MenuSection onAddToCart={handleAddToCart} />
        <Reviews />
      </main>
      <Footer />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        cartTotal={cartTotal}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onCheckout={handleCheckout}
      />
      <Toast
        message={toast.message}
        show={toast.show}
        onClose={() => setToast({ show: false, message: '' })}
      />
    </div>
  );
}

export default App;
