# NewsHub - Full Stack News Application

A Bloomberg-style news application built with React and Express.js.

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
# Install all dependencies (root + workspaces)
npm install

# Or install separately
npm install --workspaces
```

### Development

```bash
# Run both client and server concurrently
npm run dev

# Or run separately
npm run dev:client  # Frontend at http://localhost:5173
npm run dev:server  # Backend at http://localhost:5000
```

### Production

```bash
# Build client
npm run build

# Start server
npm start
```

---

## 📁 Project Structure

```
newshub/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── api/            # API service layer
│   │   ├── components/
│   │   │   ├── common/     # Reusable UI components
│   │   │   ├── layout/     # Navbar, Footer, Sidebar
│   │   │   └── features/   # Feature-specific components
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Page components
│   │   ├── store/          # Zustand state management
│   │   ├── styles/         # CSS files
│   │   └── utils/          # Helper functions
│   └── package.json
│
├── server/                 # Backend (Express.js)
│   ├── src/
│   │   ├── config/         # Configuration
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Express middleware
│   │   ├── routes/         # API routes
│   │   └── services/       # Business logic
│   ├── data/               # JSON data storage
│   └── package.json
│
├── package.json            # Root (workspaces config)
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/news` | Get all news (paginated) |
| GET | `/api/news/:id` | Get single news |
| GET | `/api/news/featured` | Get featured article |
| GET | `/api/news/trending` | Get trending articles |
| GET | `/api/categories` | Get all categories |
| GET | `/api/breaking` | Get breaking news |
| GET | `/api/market` | Get market data |

---

## ✨ Features

- 📰 Breaking news ticker
- 🎨 Dark/Light theme toggle
- 🔍 Real-time search
- 📊 Market data sidebar
- 📱 Responsive design
- ⚡ Fast Vite build

---

## 🛠️ Tech Stack

**Frontend:**
- React 18
- React Router
- Zustand (State Management)
- Axios
- Vite

**Backend:**
- Express.js
- Node.js
- JSON file storage

---

## 📝 License

MIT
