# ⚡ DevFeed - Premium Hacker News Story Viewer

DevFeed is a modern, full-stack application designed to provide a high-performance, aesthetically pleasing experience for browsing the newest stories from Hacker News. Built as a recruitment assignment, it demonstrates modern web development practices, clean architecture, and visually stunning UI design.

---

## 🚀 Key Features

### 💻 Frontend (Next.js & React)
- **Premium Dashboard UI**: A sleek, dark-themed sidebar layout with glassmorphism and modern typography.
- **Micro-Animations**: Fluid transitions and hover effects powered by `framer-motion`.
- **Intelligent Search**: Real-time story filtering by title, author, or keywords with debouncing.
- **Smooth Pagination**: Navigate the feed effortlessly with organized paging controls.
- **Responsive Design**: Fully optimized for various screen sizes (Mobile, Tablet, Desktop).

### ⚙️ Backend (Node.js & Express)
- **Dependency Injection**: Clean decoupled architecture for better testability and maintenance.
- **Smart Caching**: In-memory caching using `node-cache` to ensure lightning-fast responses and HN API respect.
- **RESTful API**: Structured endpoints providing paginated and searchable story data.
- **Automated Testing**: Robust suite ensuring reliability of the data layer and logic.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js (App Router), React, Framer Motion, Lucide React, Vitest.
- **Backend**: Node.js, Express, Axios, Node-cache, Jest, Supertest.
- **Styling**: Vanilla CSS with a custom-engineered design system.

---

## 📂 Getting Started

### One-Command Setup (Unified Start)
To start both the **Frontend** and **Backend** simultaneously:
```bash
cd frontend
npm install
npm run dev
```
- **Frontend URL**: `http://localhost:3000`
- **Backend URL**: `http://localhost:4000`

---

## 🌐 Deployment on Vercel

To deploy this full-stack app on Vercel, it is recommended to deploy the **Backend** and **Frontend** as two separate projects for better reliability.

### 1. Deploy the Backend
1. Create a new project in Vercel and import your repository.
2. Set the **Root Directory** to `backend`.
3. Vercel will automatically detect the settings from `backend/vercel.json`.
4. Once deployed, copy the **Deployment URL** (e.g., `https://api.yourdomain.vercel.app`).

### 2. Deploy the Frontend
1. Create another new project in Vercel and import the same repository.
2. Set the **Root Directory** to `frontend`.
3. Go to **Settings > Environment Variables**.
4. Add a new variable:
   - **Key**: `NEXT_PUBLIC_API_URL`
   - **Value**: `https://api.yourdomain.vercel.app/api` (Use your actual backend URL + `/api`)
5. Deploy the project.

---

## 🧪 Testing

### Backend Unit & Integration Tests
```bash
cd backend
npm test
```

### Frontend Logic Tests
```bash
cd frontend
npm test
```

---

## 📐 Architecture & Principles

### Dependency Injection
The backend follows a DI pattern where the `App` factory initializes services (e.g., `HackerNewsService`) and injects them into controllers. This ensures that the codebase remains modular and "mockable" for testing.

### Performance Caching
To minimize external API calls and latency, story IDs and detailed item data are cached for **10 minutes**. This ensures that even with hundreds of concurrent users, the application remains snappy.

### Design System
The UI uses a custom CSS variables-based design system, facilitating a dark-mode first experience with a consistent color palette (`#fb923c` for primary accents) and refined grid layouts.
