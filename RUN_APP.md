# 🚀 Running Your Application

## Current Status

✅ Backend code is ready  
❌ MongoDB needs to be started  
⏳ Waiting to run the application  

---

## Step-by-Step Guide to Run the App

### Step 1: Start MongoDB

**You have 3 options:**

#### Option A: Start MongoDB Service (Recommended - Fastest)

**Requires Administrator privileges:**

1. **Right-click** on PowerShell or Command Prompt
2. Select **"Run as Administrator"**
3. Run:
   ```bash
   net start MongoDB
   ```

#### Option B: Use MongoDB Atlas (Cloud - No Installation)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a free cluster (M0 Sandbox)
4. Click "Connect" → "Connect your application"
5. Copy the connection string
6. Update `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_db
   ```

#### Option C: Run MongoDB Manually

See `START_MONGODB.md` for detailed instructions.

---

### Step 2: Seed the Database (Optional but Recommended)

Once MongoDB is running:

```bash
npm run seed
```

This creates:
- Demo user: `demo@example.com` / `demo123`
- Sample products
- Sample invoice

---

### Step 3: Start the Backend Server

```bash
npm run dev
```

Or use the startup script:
```bash
.\start-backend.ps1
```

The server will start at: **http://localhost:5000**

---

### Step 4: Test the Backend

Open a new terminal and test:

```bash
# Health check
curl http://localhost:5000/api/health

# Or open in browser
start http://localhost:5000
```

---

### Step 5: Start the Frontend (Optional)

In a **new terminal**:

```bash
cd inventory-frontend
npm start
```

The frontend will open at: **http://localhost:3000**

---

## Quick Commands Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start backend in development mode |
| `npm start` | Start backend in production mode |
| `npm run seed` | Populate database with demo data |
| `.\start-backend.ps1` | Auto-check MongoDB and start server |

---

## Troubleshooting

### Error: "Cannot connect to MongoDB"

**Solution:** MongoDB is not running. See Step 1 above.

### Error: "Port 5000 already in use"

**Solution:** Another app is using port 5000. Either:
- Stop the other app
- Or change PORT in `.env` file to 5001, 5002, etc.

### Error: "Access is denied" when starting MongoDB

**Solution:** You need administrator privileges. Either:
- Run terminal as Administrator
- Or use MongoDB Atlas (cloud option)

---

## What to Expect

### When Backend Starts Successfully:

```
🚀 Server running in development mode on port 5000
📡 API available at http://localhost:5000
🏥 Health check: http://localhost:5000/api/health
✅ MongoDB Connected: localhost
📊 Database: inventory_db
```

### Available Endpoints:

- `http://localhost:5000` - API info
- `http://localhost:5000/api/health` - Health check
- `http://localhost:5000/api/auth/login` - Login
- `http://localhost:5000/api/products` - Products
- `http://localhost:5000/api/invoices` - Invoices
- `http://localhost:5000/api/reports/dashboard` - Dashboard stats

---

## Testing the API

### Using cURL:

```bash
# Login with demo account
curl -X POST http://localhost:5000/api/auth/login ^
  -H "Content-Type: application/json" ^
  -d "{\"email\":\"demo@example.com\",\"password\":\"demo123\"}"
```

### Using Browser:

Just open: http://localhost:5000

You'll see the API welcome message with all available endpoints.

---

## Next Steps After Server is Running

1. ✅ Test API endpoints (see TESTING.md)
2. 🎨 Start the frontend
3. 🔗 Login with demo credentials
4. 📊 Explore the dashboard
5. 🚀 Start building your UI

---

## Need Help?

- **MongoDB Issues:** See `START_MONGODB.md`
- **API Testing:** See `TESTING.md`
- **Setup Questions:** See `QUICKSTART.md`
- **Architecture:** See `ARCHITECTURE.md`

---

## Current Blocker

⚠️ **MongoDB is not running**

Please start MongoDB using one of the methods in Step 1, then run:

```bash
npm run dev
```

That's it! 🎉
