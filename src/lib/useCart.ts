import { useState, useEffect, useCallback } from 'react';
import { supabase, getSessionId, type CartItem } from './supabase';

export function useCart() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const sessionId = getSessionId();

  const fetchCart = useCallback(async () => {
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Cart fetch error:', error);
      return;
    }
    setCart(data || []);
  }, [sessionId]);

  useEffect(() => {
    fetchCart().finally(() => setLoading(false));
  }, [fetchCart]);

  const addToCart = async (item: {
    menu_item_id?: string | null;
    special_offer_id?: string | null;
    item_name: string;
    item_price: number;
  }) => {
    const existing = cart.find(
      (c) =>
        (item.menu_item_id && c.menu_item_id === item.menu_item_id) ||
        (item.special_offer_id && c.special_offer_id === item.special_offer_id)
    );

    if (existing) {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity: existing.quantity + 1 })
        .eq('id', existing.id);
      if (error) console.error('Cart update error:', error);
    } else {
      const { error } = await supabase.from('cart_items').insert({
        session_id: sessionId,
        menu_item_id: item.menu_item_id || null,
        special_offer_id: item.special_offer_id || null,
        item_name: item.item_name,
        item_price: item.item_price,
        quantity: 1,
      });
      if (error) console.error('Cart insert error:', error);
    }
    await fetchCart();
  };

  const updateQuantity = async (id: string, delta: number) => {
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    const newQty = item.quantity + delta;
    if (newQty <= 0) {
      const { error } = await supabase.from('cart_items').delete().eq('id', id);
      if (error) console.error('Cart delete error:', error);
    } else {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity: newQty })
        .eq('id', id);
      if (error) console.error('Cart update error:', error);
    }
    await fetchCart();
  };

  const removeItem = async (id: string) => {
    const { error } = await supabase.from('cart_items').delete().eq('id', id);
    if (error) console.error('Cart delete error:', error);
    await fetchCart();
  };

  const clearCart = async () => {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('session_id', sessionId);
    if (error) console.error('Cart clear error:', error);
    await fetchCart();
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.item_price * item.quantity,
    0
  );

  return {
    cart,
    loading,
    addToCart,
    updateQuantity,
    removeItem,
    clearCart,
    cartCount,
    cartTotal,
  };
}
