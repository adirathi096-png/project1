import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import type { CartItem } from '../lib/supabase';

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
  cart: CartItem[];
  cartTotal: number;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
};

export function CartDrawer({
  open,
  onClose,
  cart,
  cartTotal,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartDrawerProps) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          open ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-[70] w-full max-w-md bg-[#1a1a1a] border-l border-white/10 transition-transform duration-300 flex flex-col ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-400" />
            <h2 className="text-white font-semibold text-lg">Your Cart</h2>
            {cart.length > 0 && (
              <span className="text-amber-400 text-sm">
                ({cart.reduce((s, i) => s + i.quantity, 0)})
              </span>
            )}
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-white/10 transition-colors"
            aria-label="Close cart"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                <ShoppingBag className="w-10 h-10 text-gray-600" />
              </div>
              <p className="text-gray-400 text-lg font-medium">
                Your cart is empty
              </p>
              <p className="text-gray-600 text-sm mt-1">
                Add some delicious dishes to get started!
              </p>
              <button
                onClick={onClose}
                className="mt-6 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold text-sm hover:scale-105 transition-transform"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.03] border border-white/10"
                >
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium text-sm truncate">
                      {item.item_name}
                    </h3>
                    <p className="text-amber-400 text-sm font-semibold mt-0.5">
                      ₹{item.item_price}
                    </p>
                  </div>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 bg-white/5 rounded-full px-1 py-1">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-7 h-7 rounded-full bg-white/5 hover:bg-amber-500/20 flex items-center justify-center transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5 text-gray-300" />
                    </button>
                    <span className="text-white text-sm font-medium w-5 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-7 h-7 rounded-full bg-white/5 hover:bg-amber-500/20 flex items-center justify-center transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5 text-gray-300" />
                    </button>
                  </div>

                  <button
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 rounded-full hover:bg-red-500/20 transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 className="w-4 h-4 text-gray-500 hover:text-red-400" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-white/10 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Subtotal</span>
              <span className="text-white font-semibold">₹{cartTotal}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-400 text-sm">Delivery</span>
              <span className="text-green-400 text-sm font-medium">Free</span>
            </div>
            <div className="h-px bg-white/10" />
            <div className="flex items-center justify-between">
              <span className="text-white font-semibold">Total</span>
              <span className="text-2xl font-bold text-amber-400">
                ₹{cartTotal}
              </span>
            </div>
            <button
              onClick={onCheckout}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 text-black font-semibold text-sm hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] transition-all hover:scale-[1.02]"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
