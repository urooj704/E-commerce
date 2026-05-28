// =============================================
// MAISON — Local API Client (Replaces Supabase)
// =============================================

const API_URL = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')
  ? (window.location.port === '3000' ? '/api' : 'http://localhost:3000/api')
  : 'https://ujjee-e-commerce.hf.space/api';

function getToken() {
  const user = JSON.parse(localStorage.getItem('maison_auth') || 'null');
  return user?.session?.access_token || '';
}

async function apiFetch(endpoint, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(getToken() ? { 'Authorization': `Bearer ${getToken()}` } : {})
  };
  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers });
  return res.json();
}

// ── AUTH ──────────────────────────────────────
const Auth = {
  async signUp(email, password, name) {
    const res = await apiFetch('/auth/signup', {
      method: 'POST',
      body: JSON.stringify({ email, password, name })
    });
    if (res.data) {
      localStorage.setItem('maison_auth', JSON.stringify(res.data));
      this._notify();
    }
    return res;
  },

  async signIn(email, password) {
    const res = await apiFetch('/auth/signin', {
      method: 'POST',
      body: JSON.stringify({ email, password })
    });
    if (res.data) {
      localStorage.setItem('maison_auth', JSON.stringify(res.data));
      this._notify();
    }
    return res;
  },

  async signOut() {
    localStorage.removeItem('maison_auth');
    this._notify();
    return { error: null };
  },

  async getUser() {
    const auth = JSON.parse(localStorage.getItem('maison_auth') || 'null');
    return auth ? auth.user : null;
  },

  _callbacks: [],
  onAuthChange(callback) {
    this._callbacks.push(callback);
  },
  _notify() {
    this._callbacks.forEach(cb => cb());
  }
};

// ── MENU / PRODUCTS ───────────────────────────
// For the frontend, we still just use the ALL_DISHES array defined in pages,
// or we could fetch from the backend. Since the menu is hardcoded in HTML,
// we'll just mock this for compatibility with existing JS if any.
const Menu = {
  async getAll(category = null) {
    return { data: window.ALL_DISHES || [], error: null };
  },
  async getById(id) {
    const dishes = window.ALL_DISHES || [];
    return { data: dishes.find(d => d.id === id), error: null };
  }
};

// ── CART (localStorage + sync) ────────────────
const Cart = {
  KEY: 'maison_cart',

  get() {
    return JSON.parse(localStorage.getItem(this.KEY) || '[]');
  },

  add(product) {
    const cart = this.get();
    const existing = cart.find(i => i.id === product.id);
    if (existing) existing.qty++;
    else cart.push({ ...product, qty: 1 });
    localStorage.setItem(this.KEY, JSON.stringify(cart));
    this.updateBadge();
    return cart;
  },

  remove(id) {
    const cart = this.get().filter(i => i.id !== id);
    localStorage.setItem(this.KEY, JSON.stringify(cart));
    this.updateBadge();
    return cart;
  },

  updateQty(id, delta) {
    const cart = this.get();
    const item = cart.find(i => i.id === id);
    if (!item) return cart;
    item.qty += delta;
    if (item.qty <= 0) return this.remove(id);
    localStorage.setItem(this.KEY, JSON.stringify(cart));
    this.updateBadge();
    return cart;
  },

  clear() {
    localStorage.removeItem(this.KEY);
    this.updateBadge();
  },

  total() {
    return this.get().reduce((s, i) => s + i.price * i.qty, 0);
  },

  count() {
    return this.get().reduce((s, i) => s + i.qty, 0);
  },

  updateBadge() {
    const badge = document.getElementById('cartBadge');
    if (badge) {
      const c = this.count();
      badge.textContent = c;
      badge.style.display = c > 0 ? 'flex' : 'none';
    }
  }
};

// ── ORDERS ────────────────────────────────────
const Orders = {
  async create(items, total, address = '') {
    return await apiFetch('/orders', {
      method: 'POST',
      body: JSON.stringify({ items, total, address })
    });
  },

  async getMyOrders() {
    return await apiFetch('/orders');
  }
};

// ── RESERVATIONS ──────────────────────────────
const Reservations = {
  async book({ name, email, phone, date, time, guests, notes }) {
    return await apiFetch('/reservations', {
      method: 'POST',
      body: JSON.stringify({ name, email, phone, date, time, guests, notes })
    });
  }
};

// ── FAVORITES ─────────────────────────────────
const Favorites = {
  async toggle(productId) {
    return await apiFetch('/favorites/toggle', {
      method: 'POST',
      body: JSON.stringify({ productId })
    });
  },

  async getAll() {
    const res = await apiFetch('/favorites');
    return { data: res.data || [] };
  }
};

// Export to match the expected interface
window.MaisonDB = { Auth, Menu, Cart, Orders, Reservations, Favorites };
