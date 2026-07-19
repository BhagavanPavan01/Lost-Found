# Global Lost & Found — AI Matcher

A photo-based lost-and-found platform for **any city/country**, built entirely on the **MERN Stack** (MongoDB, Express, React, Node). Users can report Lost/Found items with photos and location, while an underlying matching engine (using geospatial search and eventually AI similarity matching) ranks likely matches. 

## Features
* **Auth**: Secure JWT-based Login and Registration.
* **Geospatial Matching**: Reports pin their coordinates (either via browser-based GPS or address search), and matching automatically ranks potential matches via MongoDB `$geoNear` 2dsphere indexing.
* **Location Support**: Uses entirely free tools: `Leaflet.js` mapped onto OpenStreetMap and `Nominatim` for textual address Geocoding.
* **Built for Zero-Cost Deployments**: Targets free-tier services exclusively (MongoDB Atlas free cluster, Vercel, Render, Cloudinary).

## Technology Stack

* **Frontend**: React (Vite), Tailwind CSS, React-Leaflet
* **Backend**: Node.js, Express, MongoDB (Mongoose), JWT, Bcrypt
* **Infrastructure Target**: Vercel (Frontend), Render (Backend), MongoDB Atlas (Database)

---

## 🚀 Getting Started

The project is structured into two main directories: `/client` (Frontend) and `/server` (Backend).

### 1. Requirements
* [Node.js](https://nodejs.org/en/) installed on your machine.
* A valid connection string for MongoDB Atlas (or a local MongoDB installation). *Note: The server is temporarily configured to use `mongodb-memory-server` if no URI is provided, so you can test immediately with zero database setup!*

### 2. Backend Setup
1. Open a terminal and navigate to the backend directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up your environment variables:
   Copy `.env.example` to `.env` and fill in your keys (Optional for local testing).
   ```bash
   cp .env.example .env
   ```
4. Start the backend development server:
   ```bash
   npm start
   ```
   > The backend will listen on `http://localhost:5000`

### 3. Frontend Setup
1. Open a new, separate terminal and navigate into the frontend directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
   > The frontend will typically listen on `http://localhost:5173`. Open this URL in your browser.

---

## 🛠 Project Build Phases

* [x] **Phase 1 (MVP)** — Auth, report creation, maps & Nominatim search, basic UI, and category/geospatial-radius matching mechanism. (*Currently Implemented*)
* [ ] **Phase 2 (AI Matching)** — Integrate Hugging Face AI embeddings for analyzing textual reporting parameters and image similarity using MongoDB Atlas Vector Search.
* [ ] **Phase 3 (Admin Flows)** — Multi-tier verification flow to prevent fraud, and advanced regional Admin dashboard management.
* [ ] **Phase 4 (Final Polish)** — Web push/Email alerts and deploy instructions for Vercel/Render ecosystem. 
