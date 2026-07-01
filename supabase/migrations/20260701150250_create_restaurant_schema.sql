/*
# Tyagan Ki Rasoi - Restaurant Schema

1. New Tables
  - `menu_categories` - groups like MAIN COURSE, PARANTHA, SABJI & RAITA
  - `menu_items` - individual dishes with name, price, category, veg flag
  - `special_offers` - limited-time specials (e.g. Navratri Vrat Special)
  - `reviews` - customer reviews with star rating and comment
  - `cart_items` - persistent cart for anonymous users keyed by session_id

2. Security
  - RLS enabled on all tables
  - anon + authenticated can read menu data and specials
  - anon + authenticated can write cart_items and reviews
*/

-- Categories
CREATE TABLE IF NOT EXISTS menu_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE menu_categories ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_menu_categories" ON menu_categories;
CREATE POLICY "anon_select_menu_categories" ON menu_categories FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_menu_categories" ON menu_categories;
CREATE POLICY "anon_insert_menu_categories" ON menu_categories FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Menu items
CREATE TABLE IF NOT EXISTS menu_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid NOT NULL REFERENCES menu_categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  price numeric(10,2) NOT NULL,
  is_veg boolean NOT NULL DEFAULT true,
  description text,
  image_url text,
  is_available boolean NOT NULL DEFAULT true,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE menu_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_menu_items" ON menu_items;
CREATE POLICY "anon_select_menu_items" ON menu_items FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_menu_items" ON menu_items;
CREATE POLICY "anon_insert_menu_items" ON menu_items FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Special offers
CREATE TABLE IF NOT EXISTS special_offers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  label text NOT NULL DEFAULT 'Limited Time',
  title text NOT NULL,
  description text,
  price numeric(10,2) NOT NULL,
  image_url text,
  is_veg boolean NOT NULL DEFAULT true,
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE special_offers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_special_offers" ON special_offers;
CREATE POLICY "anon_select_special_offers" ON special_offers FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_special_offers" ON special_offers;
CREATE POLICY "anon_insert_special_offers" ON special_offers FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_reviews" ON reviews;
CREATE POLICY "anon_select_reviews" ON reviews FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_reviews" ON reviews;
CREATE POLICY "anon_insert_reviews" ON reviews FOR INSERT
  TO anon, authenticated WITH CHECK (true);

-- Cart items (session-based, no auth)
CREATE TABLE IF NOT EXISTS cart_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id text NOT NULL,
  menu_item_id uuid REFERENCES menu_items(id) ON DELETE CASCADE,
  special_offer_id uuid REFERENCES special_offers(id) ON DELETE CASCADE,
  item_name text NOT NULL,
  item_price numeric(10,2) NOT NULL,
  quantity int NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at timestamptz DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_cart_items_session ON cart_items(session_id);

ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_select_cart_items" ON cart_items;
CREATE POLICY "anon_select_cart_items" ON cart_items FOR SELECT
  TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_cart_items" ON cart_items;
CREATE POLICY "anon_insert_cart_items" ON cart_items FOR INSERT
  TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_cart_items" ON cart_items;
CREATE POLICY "anon_update_cart_items" ON cart_items FOR UPDATE
  TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_cart_items" ON cart_items;
CREATE POLICY "anon_delete_cart_items" ON cart_items FOR DELETE
  TO anon, authenticated USING (true);
