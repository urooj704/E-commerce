-- =============================================
-- MAISON — Supabase SQL Schema
-- Run this in: Supabase Dashboard → SQL Editor
-- =============================================

-- PRODUCTS TABLE
CREATE TABLE products (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  description TEXT,
  price       DECIMAL(10,2) NOT NULL,
  orig_price  DECIMAL(10,2),
  category    TEXT NOT NULL CHECK (category IN ('pizza','burger','pasta','chicken','sushi','dessert')),
  badge       TEXT CHECK (badge IN ('popular','new','sale')),
  rating      DECIMAL(3,1) DEFAULT 4.5,
  reviews     INT DEFAULT 0,
  is_available BOOLEAN DEFAULT TRUE,
  sort_order  INT DEFAULT 0,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);

-- ORDERS TABLE
CREATE TABLE orders (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID REFERENCES auth.users(id) ON DELETE SET NULL,
  items            JSONB NOT NULL,
  total            DECIMAL(10,2) NOT NULL,
  status           TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','preparing','out_for_delivery','delivered','cancelled')),
  delivery_address TEXT,
  notes            TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW(),
  updated_at       TIMESTAMPTZ DEFAULT NOW()
);

-- RESERVATIONS TABLE
CREATE TABLE reservations (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  phone      TEXT,
  date       DATE NOT NULL,
  time       TIME NOT NULL,
  guests     INT NOT NULL CHECK (guests > 0 AND guests <= 20),
  notes      TEXT,
  status     TEXT DEFAULT 'pending' CHECK (status IN ('pending','confirmed','cancelled')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- FAVORITES TABLE
CREATE TABLE favorites (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id    UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE CASCADE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(user_id, product_id)
);

-- ── ROW LEVEL SECURITY ──────────────────────
ALTER TABLE products     ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders       ENABLE ROW LEVEL SECURITY;
ALTER TABLE reservations ENABLE ROW LEVEL SECURITY;
ALTER TABLE favorites    ENABLE ROW LEVEL SECURITY;

-- Products: anyone can read
CREATE POLICY "products_read" ON products FOR SELECT USING (TRUE);

-- Orders: users see own orders only
CREATE POLICY "orders_own" ON orders
  FOR ALL USING (auth.uid() = user_id);

-- Reservations: anyone can insert, admin reads
CREATE POLICY "reservations_insert" ON reservations
  FOR INSERT WITH CHECK (TRUE);

-- Favorites: users manage their own
CREATE POLICY "favorites_own" ON favorites
  FOR ALL USING (auth.uid() = user_id);

-- ── SAMPLE DATA ─────────────────────────────
INSERT INTO products (name, description, price, orig_price, category, badge, rating, reviews, sort_order) VALUES
('Margherita Perfetta',  'San Marzano tomatoes · fior di latte · fresh basil · EVOO',         14.99, NULL,  'pizza',   'popular', 4.8, 245, 1),
('Pepperoni Supreme',    'Double pepperoni · mozzarella · oregano · tomato base',              16.99, NULL,  'pizza',   NULL,      4.6, 198, 2),
('Wagyu Smash Burger',   'A5 Wagyu beef · truffle aioli · aged cheddar · brioche bun',         24.99, NULL,  'burger',  'new',     5.0,  89, 3),
('BBQ Chicken Burger',   'Grilled chicken · house BBQ sauce · caramelized onion',              12.99, 15.99, 'burger',  'sale',    4.7, 180, 4),
('Penne Arrabbiata',     'San Marzano · handmade penne · basil · aged parmesan · chilli oil', 18.99, NULL,  'pasta',   NULL,      4.8, 156, 5),
('Black Truffle Fettuccine', 'Handmade fettuccine · Périgord truffle cream · parmesan',       22.99, NULL,  'pasta',   'popular', 4.9,  92, 6),
('Crispy Fried Chicken', 'Buttermilk brine · secret spice blend · house dipping sauce',       16.99, NULL,  'chicken', 'popular', 4.7, 310, 7),
('Omakase Sushi Set',    'Wild salmon · tuna nigiri · avocado rolls · wasabi · soy',          38.99, NULL,  'sushi',   'new',     4.9, 134, 8),
('Dragon Roll',          'Shrimp tempura · avocado · eel sauce · tobiko',                     24.99, NULL,  'sushi',   NULL,      4.8,  88, 9),
('Chocolate Layer Cake', '72% Valrhona · vanilla bean gelato · edible gold · berry coulis',    9.99, NULL,  'dessert', 'popular', 4.9, 421,10),
('Crème Brûlée',         'Madagascan vanilla · caramelised sugar crust · fresh berries',       8.99, NULL,  'dessert', NULL,      4.7, 203,11);

-- ── UPDATED_AT TRIGGER ──────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER orders_updated_at
  BEFORE UPDATE ON orders
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();
