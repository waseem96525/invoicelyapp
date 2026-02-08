# MongoDB Error 1067 - Fix Guide

## Problem Identified

MongoDB is crashing with:
```
System error 1067 has occurred.
The process terminated unexpectedly.
```

**Root Cause:** Access denied error when MongoDB tries to write crash dumps.

---

## ✅ RECOMMENDED SOLUTION: Use MongoDB Atlas (Cloud)

**This is the fastest and most reliable solution!**

### Why MongoDB Atlas?
- ✅ No installation issues
- ✅ No permission problems
- ✅ Free tier available
- ✅ 5-minute setup
- ✅ Always works

### Setup Steps:
1. Follow the guide in `MONGODB_ATLAS_SETUP.md`
2. Update your `.env` file with the Atlas connection string
3. Your server (already running) will auto-reconnect!

---

## Alternative: Fix Local MongoDB

If you really want to use local MongoDB, try these fixes:

### Fix 1: Run MongoDB from Command Line (Easiest)

1. **Open PowerShell as Administrator**
2. **Navigate to MongoDB bin folder:**
   ```powershell
   cd "C:\Program Files\MongoDB\Server\8.2\bin"
   ```

3. **Create data directory:**
   ```powershell
   mkdir C:\data\db -Force
   ```

4. **Start MongoDB manually:**
   ```powershell
   .\mongod.exe --dbpath C:\data\db
   ```

5. **Keep this window open** - MongoDB is now running!

6. **In your project terminal, run:**
   ```bash
   npm run seed
   ```

### Fix 2: Fix Permissions

1. **Open PowerShell as Administrator**

2. **Give full permissions to MongoDB folder:**
   ```powershell
   icacls "C:\Program Files\MongoDB\Server\8.2" /grant Everyone:(OI)(CI)F /T
   icacls "C:\data\db" /grant Everyone:(OI)(CI)F /T
   ```

3. **Try starting the service again:**
   ```powershell
   net start MongoDB
   ```

### Fix 3: Reinstall MongoDB

1. **Uninstall MongoDB:**
   - Go to Control Panel → Programs → Uninstall
   - Find "MongoDB" and uninstall

2. **Delete data directory:**
   ```powershell
   Remove-Item "C:\data\db" -Recurse -Force -ErrorAction SilentlyContinue
   ```

3. **Download latest MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Download Windows installer

4. **Install with these options:**
   - Choose "Complete" installation
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Run service as Network Service user"
   - Data Directory: `C:\data\db`
   - Log Directory: `C:\data\log`

5. **After installation:**
   ```powershell
   net start MongoDB
   ```

### Fix 4: Use Different Data Directory

1. **Create new data directory:**
   ```powershell
   mkdir C:\mongodb-data -Force
   ```

2. **Update MongoDB config:**
   - Edit: `C:\Program Files\MongoDB\Server\8.2\bin\mongod.cfg`
   - Find `dbPath:` and change to:
     ```yaml
     storage:
       dbPath: C:\mongodb-data
     ```

3. **Restart service:**
   ```powershell
   net stop MongoDB
   net start MongoDB
   ```

---

## Quick Decision Guide

**Choose your path:**

### Path A: I want it working NOW (5 minutes)
→ **Use MongoDB Atlas** (see `MONGODB_ATLAS_SETUP.md`)

### Path B: I want local MongoDB (15-30 minutes)
→ Try **Fix 1** (run from command line)
→ If that doesn't work, try **Fix 2** (permissions)
→ If still failing, try **Fix 3** (reinstall)

---

## What to Do Right Now

### Option 1: MongoDB Atlas (Recommended)

1. Open `MONGODB_ATLAS_SETUP.md`
2. Follow the 6 steps
3. Update `.env` with Atlas connection string
4. Watch your terminal - server will auto-reconnect!

### Option 2: Local MongoDB

1. Open **NEW PowerShell as Administrator**
2. Run:
   ```powershell
   cd "C:\Program Files\MongoDB\Server\8.2\bin"
   mkdir C:\data\db -Force
   .\mongod.exe --dbpath C:\data\db
   ```
3. Keep that window open
4. Your server will connect automatically!

---

## After MongoDB is Running

Once you see in your terminal:
```
✅ MongoDB Connected: localhost
📊 Database: inventory_db
```

Then run:
```bash
npm run seed
```

This creates demo data and you're ready to go! 🚀

---

## Need Help?

- **MongoDB Atlas Setup:** See `MONGODB_ATLAS_SETUP.md`
- **Testing the API:** See `TESTING.md`
- **Running the App:** See `RUN_APP.md`

**My recommendation:** Go with MongoDB Atlas. It's easier, more reliable, and you won't have these permission issues! 💡
