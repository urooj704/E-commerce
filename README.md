# 🍽️ Maison — Fine Dining & E-Commerce Platform

Welcome to **Maison**, an ultra-premium, interactive fine dining and e-commerce web platform. Designed with sleek aesthetics, stunning golden accents, smooth animations, and a responsive structure, Maison delivers an immersive digital luxury experience.

This project is built using a **decoupled architecture**:
*   **Frontend:** Pure HTML5, CSS3, and Vanilla JavaScript with rich animations (perfectly optimized for hosting on **Netlify**).
*   **Backend:** A lightweight, self-contained **Express.js** API server using an **SQLite** database (configured for deployment on **Hugging Face Spaces** using Docker).

---

## ✨ Features

### 🎨 Visual & Interaction Design (Wow-Factor)
*   **Cinematic Hero Section:** Gorgeous full-screen video background showcasing culinary craftsmanship.
*   **Premium Gold Theme:** Harmonious HSL colors, gold gradients, glassmorphism, and dark-mode premium feel.
*   **Interactive 3D Elements:** 3D dish orbit rotation and fluid floating gold particles.
*   **Responsive Layout:** Tailored perfectly for desktops, tablets, and smartphones.
*   **Micro-animations:** Custom liquid gold cursor, smooth scroll transitions, and page reveal animations.

### 🛒 E-Commerce & Management System
*   **User Authentication:** Out-of-the-box user registration (Sign-up/Sign-in) using JWT tokens.
*   **Interactive Cart Drawer:** LocalStorage-persisted cart matching the menu system.
*   **Table Reservations:** Full table-booking request system.
*   **Order Checkout & Tracking:** Complete pipeline to place orders and track their status.
*   **Favorites System:** Heart any item to save it instantly in your user account.

---

## 🏗️ Project Architecture

```text
maison/
├── assets/             ← Images, photos, and video assets
│   ├── images/
│   └── hero-video.mp4
├── css/
│   └── style.css       ← Premium stylesheets (glassmorphism & responsive layouts)
├── js/
│   ├── api.js          ← Unified local/production API client
│   ├── main.js         ← Application core logic
│   ├── data.js         ← Food menu information
│   ├── images.js       ← Optimized base64 image data
│   └── animations.js   ← Scroll animations & floating particles
├── pages/
│   ├── account.html    ← User profile, orders, and favorites
│   ├── checkout.html   ← Secure order checkout
│   ├── menu.html       ← Complete digital food menu
│   ├── reservations.html ← Dynamic table booking form
│   └── tracking.html   ← Real-time order tracking
├── Dockerfile          ← Docker configuration for Hugging Face Spaces
├── server.js           ← Express API server & SQLite database model
├── package.json        ← Backend and dev dependencies
├── index.html          ← Platform entry page (Home)
└── README.md           ← Project documentation (You are here!)
```

---

## 💻 Local Development Setup

Follow these simple steps to run both the frontend and backend locally on your computer:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/urooj704/E-commerce.git
    cd E-commerce
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start the local backend server:**
    ```bash
    node server.js
    ```
    *The backend server will spin up on [http://localhost:3000](http://localhost:3000).*

4.  **Open the website:**
    Simply open the root `index.html` file using **Live Server** in VS Code, or host it locally. The application will dynamically talk to `http://localhost:3000/api` for authentication, orders, reservations, and favorites!

---

## 🚀 Production Deployment

### 1. 🧠 Backend API (Hugging Face Spaces)
The backend is completely dockerized and ready for **Hugging Face Spaces**. It uses a persistent SQLite database, requiring **no cloud database subscriptions or external API keys**.

*   **Setup on Hugging Face:**
    1. Create a new **Space** on Hugging Face.
    2. Select **Docker** as the SDK.
    3. Choose the **Blank** template.
    4. Clone the space locally and add the backend files (`server.js`, `package.json`, `Dockerfile`, `.dockerignore`) or push directly.
    5. Your backend will compile native dependencies (SQLite, Bcrypt) securely inside the container and host the API at `https://ujjee-e-commerce.hf.space`.

### 🌐 Live Backend Endpoint:
`https://ujjee-e-commerce.hf.space/`

---

### 2. 💻 Frontend Web App (Netlify)
The frontend is hosted independently and talks to the Hugging Face API dynamically in production.

*   **Setup on Netlify:**
    1. Connect your GitHub repository (`urooj704/E-commerce`) to Netlify.
    2. Configure the deployment settings:
        *   **Build command:** *(Leave completely blank)*
        *   **Publish directory:** `./` (or the root folder containing `index.html`)
    3. Deploy! Netlify will host the frontend statically and communicate perfectly with the Hugging Face API without CORS blocks.

---

## 🔒 Security & Optimization Notes
*   **Database Persistence:** In production, SQLite data is stored in the `/data` directory in the container for full persistence between container builds.
*   **Dynamic API Switching:** The `js/api.js` client switches automatically between `localhost:3000` during local development, and the live Hugging Face Space endpoint in production.
*   **Secret Key Configuration:** For production-grade security, you can set the `JWT_SECRET` environment variable in your Hugging Face Space settings.
