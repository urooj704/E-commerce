const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

// Root route for checking API status
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Maison Backend API is running successfully on Hugging Face Spaces!',
    endpoints: {
      auth: {
        signup: '/api/auth/signup',
        signin: '/api/auth/signin',
        user: '/api/auth/user'
      },
      orders: '/api/orders',
      reservations: '/api/reservations',
      favorites: '/api/favorites'
    }
  });
});

const DB_PATH = process.env.DB_PATH || './maison.db';
const db = new sqlite3.Database(DB_PATH, (err) => {
  if (err) console.error('Database error:', err.message);
  else console.log('Connected to SQLite at', DB_PATH);
});
const JWT_SECRET = process.env.JWT_SECRET || 'maison_super_secret_key_123';

// Initialize Database Schema
db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE,
    password TEXT,
    name TEXT
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    items TEXT,
    total REAL,
    delivery_address TEXT,
    status TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS reservations (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT,
    email TEXT,
    phone TEXT,
    date TEXT,
    time TEXT,
    guests INTEGER,
    notes TEXT,
    status TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS favorites (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    product_id TEXT,
    UNIQUE(user_id, product_id)
  )`);
});

// Middleware to authenticate
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ error: { message: 'Unauthorized' } });
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ error: { message: 'Invalid Token' } });
  }
};

// ── AUTH ENDPOINTS ──
app.post('/api/auth/signup', async (req, res) => {
  const { email, password, name } = req.body;
  const hash = await bcrypt.hash(password, 10);
  db.run(`INSERT INTO users (email, password, name) VALUES (?, ?, ?)`, [email, hash, name], function(err) {
    if (err) return res.json({ error: { message: 'Email already exists' } });
    const token = jwt.sign({ id: this.lastID, email, name }, JWT_SECRET);
    res.json({ data: { user: { id: this.lastID, email, name }, session: { access_token: token } } });
  });
});

app.post('/api/auth/signin', (req, res) => {
  const { email, password } = req.body;
  db.get(`SELECT * FROM users WHERE email = ?`, [email], async (err, user) => {
    if (!user) return res.json({ error: { message: 'Invalid email or password' } });
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.json({ error: { message: 'Invalid email or password' } });
    const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, JWT_SECRET);
    res.json({ data: { user: { id: user.id, email: user.email, name: user.name }, session: { access_token: token } } });
  });
});

app.get('/api/auth/user', authenticate, (req, res) => {
  res.json({ data: { user: req.user } });
});

// ── ORDERS ENDPOINTS ──
app.post('/api/orders', authenticate, (req, res) => {
  const { items, total, address } = req.body;
  db.run(`INSERT INTO orders (user_id, items, total, delivery_address, status) VALUES (?, ?, ?, ?, ?)`,
    [req.user.id, JSON.stringify(items), total, address, 'pending'], function(err) {
    if (err) return res.json({ error: { message: 'Failed to place order' } });
    res.json({ data: { id: this.lastID } });
  });
});

app.get('/api/orders', authenticate, (req, res) => {
  db.all(`SELECT * FROM orders WHERE user_id = ? ORDER BY created_at DESC`, [req.user.id], (err, rows) => {
    if (err) return res.json({ error: { message: 'Failed to fetch orders' } });
    const mapped = rows.map(r => ({ ...r, items: JSON.parse(r.items) }));
    res.json({ data: mapped });
  });
});

// ── RESERVATIONS ENDPOINTS ──
app.post('/api/reservations', (req, res) => {
  const { name, email, phone, date, time, guests, notes } = req.body;
  db.run(`INSERT INTO reservations (name, email, phone, date, time, guests, notes, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [name, email, phone, date, time, guests, notes, 'pending'], function(err) {
    if (err) return res.json({ error: { message: 'Failed to book reservation' } });
    res.json({ data: { id: this.lastID } });
  });
});

app.get('/api/reservations', authenticate, (req, res) => {
  db.all(`SELECT * FROM reservations WHERE email = ? ORDER BY created_at DESC`, [req.user.email], (err, rows) => {
    if (err) return res.json({ error: { message: 'Failed to fetch reservations' } });
    res.json({ data: rows });
  });
});

// ── FAVORITES ENDPOINTS ──
app.post('/api/favorites/toggle', authenticate, (req, res) => {
  const { productId } = req.body;
  db.get(`SELECT id FROM favorites WHERE user_id = ? AND product_id = ?`, [req.user.id, productId], (err, row) => {
    if (row) {
      db.run(`DELETE FROM favorites WHERE id = ?`, [row.id], () => {
        res.json({ data: { favorited: false } });
      });
    } else {
      db.run(`INSERT INTO favorites (user_id, product_id) VALUES (?, ?)`, [req.user.id, productId], () => {
        res.json({ data: { favorited: true } });
      });
    }
  });
});

app.get('/api/favorites', authenticate, (req, res) => {
  db.all(`SELECT product_id FROM favorites WHERE user_id = ?`, [req.user.id], (err, rows) => {
    if (err) return res.json({ data: [] });
    res.json({ data: rows.map(r => r.product_id) });
  });
});

const PORT = process.env.PORT || 7860;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Maison API running on port ${PORT}`);
});
