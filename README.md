# 🍽️ Maison — Ultra-Premium Fine Dining & E-Commerce Platform

<div align="center">

![Maison Banner](https://img.shields.io/badge/Maison-Fine%20Dining%20Platform-c9a84c?style=for-the-badge&labelColor=1a1a1a)

**A cinematic, luxury fine dining and e-commerce web experience — crafted with elegance.**

[![Live Demo](https://img.shields.io/badge/🌐%20Live%20Demo-e-commerce--project88.netlify.app-c9a84c?style=for-the-badge&labelColor=1a1a1a)](https://e-commerce-project88.netlify.app/)
[![Backend API](https://img.shields.io/badge/⚙️%20Backend%20API-ujjee--e--commerce.hf.space-4a90d9?style=for-the-badge&labelColor=1a1a1a)](https://ujjee-e-commerce.hf.space)
[![GitHub](https://img.shields.io/badge/GitHub-urooj704%2FE--commerce-white?style=for-the-badge&logo=github&labelColor=1a1a1a)](https://github.com/urooj704/E-commerce)

</div>

---

## ✨ Overview

**Maison** is an ultra-premium fine dining and e-commerce web platform that delivers a fully immersive digital luxury experience. With cinematic visuals, gold-accented design, smooth micro-animations, and a complete order management system, Maison sets a new standard for restaurant web experiences.

> Built with a **decoupled architecture** — a static frontend hosted on Netlify, powered by a Dockerized Express.js + SQLite backend on Hugging Face Spaces.

---

## 🚀 Live Links

| Service | URL |
|--------|-----|
| 🌐 **Frontend (Netlify)** | [e-commerce-project88.netlify.app](https://e-commerce-project88.netlify.app/) |
| ⚙️ **Backend API (Hugging Face)** | [ujjee-e-commerce.hf.space](https://ujjee-e-commerce.hf.space) |

---

## 🎨 Features

### Visual & Interaction Design
- **Cinematic Hero Section** — Full-screen video background showcasing culinary craftsmanship
- **Premium Gold Theme** — HSL-based gold gradients, glassmorphism, and deep dark-mode aesthetics
- **Interactive 3D Elements** — 3D dish orbit rotation and floating gold particle effects
- **Liquid Gold Cursor** — Custom animated cursor for an elevated feel
- **Micro-animations** — Smooth scroll transitions and page reveal animations
- **Fully Responsive** — Perfectly optimized for desktop, tablet, and mobile

### E-Commerce & User System
- 🔐 **User Authentication** — Registration & login with JWT token security
- 🛒 **Cart Drawer** — Interactive cart with localStorage persistence
- 📋 **Table Reservations** — Full table-booking request system
- 📦 **Order Checkout & Tracking** — End-to-end order pipeline with real-time tracking
- ❤️ **Favorites System** — Save menu items directly to your account

---

## 🗂️ Project Structure

```
maison/
├── assets/
│   ├── images/             ← Food and restaurant visuals
│   └── hero-video.mp4      ← Cinematic background video
│
├── css/
│   └── style.css           ← Premium stylesheets (glassmorphism & responsive)
│
├── js/
│   ├── api.js              ← Unified local/production API client
│   ├── main.js             ← Application core logic
│   ├── data.js             ← Food menu data
│   ├── images.js           ← Optimized base64 image assets
│   └── animations.js       ← Scroll animations & floating particles
│
├── pages/
│   ├── account.html        ← User profile, orders & favorites
│   ├── checkout.html       ← Secure order checkout
│   ├── menu.html           ← Full interactive digital menu
│   ├── reservations.html   ← Dynamic table booking form
│   └── tracking.html       ← Real-time order tracking
│
├── index.html              ← Platform entry page (Home)
├── server.js               ← Express API server & SQLite database
├── package.json            ← Project dependencies
├── Dockerfile              ← Docker config for Hugging Face Spaces
└── README.md
```

---

## 💻 Local Development

### Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- npm

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/urooj704/E-commerce.git
cd E-commerce

# 2. Install dependencies
npm install

# 3. Start the backend server
node server.js
# Server runs at http://localhost:3000
```

4. Open `index.html` using **Live Server** in VS Code (or any local static server).

> The frontend will automatically connect to `http://localhost:3000/api` in development mode.

---

## 🚀 Production Deployment

### ⚙️ Backend — Hugging Face Spaces (Docker)

The backend is fully Dockerized and requires **zero external database** subscriptions.

1. Create a new Space on [Hugging Face](https://huggingface.co/spaces)
2. Select **Docker** as the SDK and choose the **Blank** template
3. Push the backend files (`server.js`, `package.json`, `Dockerfile`) to the Space
4. Hugging Face will build and host the API automatically

**Live API Endpoint:** `https://ujjee-e-commerce.hf.space`

---

### 🌐 Frontend — Netlify

1. Connect your GitHub repo (`urooj704/E-commerce`) to [Netlify](https://netlify.com)
2. Configure deployment settings:
   - **Build command:** *(leave blank)*
   - **Publish directory:** `./`
3. Deploy — Netlify handles everything statically with zero configuration

**Live Frontend:** `https://e-commerce-project88.netlify.app/`

---

## 🔒 Security & Architecture Notes

| Topic | Details |
|-------|---------|
| **JWT Auth** | Tokens issued on login, verified on protected API routes |
| **Database** | SQLite stored in `/data` inside the Docker container for persistence |
| **API Switching** | `api.js` auto-detects environment and switches between `localhost:3000` and the HF Space URL |
| **CORS** | Backend configured to allow requests from the Netlify frontend domain |
| **Secret Key** | Set `JWT_SECRET` as an environment variable in your Hugging Face Space settings for production security |

---

## 🛠️ Tech Stack

**Frontend**
- HTML5, CSS3, Vanilla JavaScript
- Glassmorphism UI, CSS animations
- LocalStorage for cart persistence

**Backend**
- Node.js + Express.js
- SQLite (via `better-sqlite3`)
- JWT for authentication
- bcrypt for password hashing
- Docker for containerized deployment

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ and a passion for luxury digital experiences.

**[🌐 Visit Maison](https://e-commerce-project88.netlify.app/)**

</div>
