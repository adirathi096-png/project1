import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type MenuCategory = {
  id: string;
  name: string;
  sort_order: number;
};

export type MenuItem = {
  id: string;
  category_id: string;
  name: string;
  price: number;
  is_veg: boolean;
  description: string | null;
  image_url: string | null;
  is_available: boolean;
  sort_order: number;
};

export type SpecialOffer = {
  id: string;
  label: string;
  title: string;
  description: string | null;
  price: number;
  image_url: string | null;
  is_veg: boolean;
  is_active: boolean;
};

export type Review = {
  id: string;
  customer_name: string;
  rating: number;
  comment: string | null;
  created_at: string;
};

export type CartItem = {
  id: string;
  session_id: string;
  menu_item_id: string | null;
  special_offer_id: string | null;
  item_name: string;
  item_price: number;
  quantity: number;
};

export type CartItemWithDetails = CartItem & {
  quantity: number;
};

export function getSessionId(): string {
  let id = localStorage.getItem('tkr_session_id');
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem('tkr_session_id', id);
  }
  return id;
}
