# Quick Start Guide

## Prerequisites

Before running the backend, make sure you have:

1. **MongoDB** installed and running
   - Download from: https://www.mongodb.com/try/download/community
   - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

2. **Node.js** installed (v14 or higher)
   - Download from: https://nodejs.org/

## Setup Steps

### 1. Install Dependencies (Already Done ✅)
```bash
npm install
```

### 2. Start MongoDB

**Option A: Local MongoDB**
```bash
# Windows (run in a separate terminal)
mongod

# Or if installed as a service
net start MongoDB
```

**Option B: MongoDB Atlas (Cloud)**
- Create a free cluster at https://www.mongodb.com/cloud/atlas
- Get your connection string
- Update `MONGODB_URI` in `.env` file

### 3. Configure Environment Variables

The `.env` file is already created with default values. Update if needed:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/inventory_db
JWT_SECRET=inventory_secret_key_2026_change_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### 4. Seed Database (Optional)

To populate the database with demo data:

```bash
node seed.js
```

This will create:
- Demo user (email: demo@example.com, password: demo123)
- Sample products
- Sample invoice

### 5. Start the Server

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start at: http://localhost:5000

### 6. Test the API

**Health Check:**
```bash
curl http://localhost:5000/api/health
```

**Register a User:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"Test User\",\"email\":\"test@example.com\",\"password\":\"test123\"}"
```

**Login:**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"demo@example.com\",\"password\":\"demo123\"}"
```

## Connecting Frontend

Update your React frontend to connect to the backend:

1. Install axios in frontend (if not already):
```bash
cd inventory-frontend
npm install axios
```

2. Create an API configuration file:

**inventory-frontend/src/api/config.js**
```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
```

3. Use in your components:

```javascript
import api from './api/config';

// Login
const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  localStorage.setItem('token', response.data.data.token);
  return response.data;
};

// Get products
const getProducts = async () => {
  const response = await api.get('/products');
  return response.data;
};
```

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running
- Check the connection string in `.env`
- For Atlas, make sure your IP is whitelisted

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using port 5000

### CORS Error
- Make sure CLIENT_URL in `.env` matches your frontend URL
- Default is http://localhost:3000

## Next Steps

1. ✅ Backend is ready
2. 🎨 Connect your React frontend
3. 🧪 Test all API endpoints
4. 🚀 Deploy to production (Heroku, Railway, etc.)

## API Documentation

Full API documentation is available in `README.md`

Key endpoints:
- `/api/auth/*` - Authentication
- `/api/products/*` - Product management
- `/api/invoices/*` - Invoice management
- `/api/reports/*` - Reports and analytics
