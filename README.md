# 🍽 Maison — Fine Dining Website

## Project Structure
```
maison/
├── index.html          ← Main website
├── hero-video.mp4      ← Video (download separately)
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── images.js       ← Food photos (base64)
│   ├── data.js         ← Food menu data
│   ├── supabase.js     ← Backend (Auth, Cart, Orders)
│   ├── animations.js   ← Scroll animations
│   └── main.js         ← App logic (cursor, nav, cart UI)
├── sql/
│   └── schema.sql      ← Supabase database setup
└── README.md
```

## 🔧 Supabase Setup

### Step 1 — Get credentials
Go to: https://supabase.com → Your Project → Settings → API

### Step 2 — Add to js/supabase.js
```js
const SUPABASE_URL = 'https://xxxx.supabase.co';
const SUPABASE_KEY = 'your-anon-key';
```

### Step 3 — Run SQL
Supabase Dashboard → SQL Editor → paste contents of `sql/schema.sql` → Run

### Step 4 — Enable Email Auth
Supabase → Authentication → Providers → Email → Enable

## 🚀 Running
Put `index.html` and `hero-video.mp4` in the SAME folder, then open in Chrome.

Or use a local server:
```bash
python -m http.server 3000
# Visit: http://localhost:3000
```

## ✨ Features
- Hero with video background
- Burger real photo + scroll zoom (replaces CSS art)
- Food slide animation (6 dishes, faster scroll)
- 3D orbit animation (faster rotation)
- Floating gold particles
- Cart drawer (localStorage)
- Auth modal (Supabase sign in/up)
- Order placement
- Scroll reveal animations
- Custom gold cursor
