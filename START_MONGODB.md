# How to Start MongoDB on Windows

## Option 1: Start MongoDB Service (Requires Admin Rights)

### Method A: Using Command Prompt as Administrator
1. Right-click on **Command Prompt** or **PowerShell**
2. Select **"Run as Administrator"**
3. Run this command:
```bash
net start MongoDB
```

### Method B: Using Services Manager
1. Press `Win + R`
2. Type `services.msc` and press Enter
3. Find **MongoDB** in the list
4. Right-click and select **Start**

---

## Option 2: Run MongoDB Manually (No Admin Required)

### Find MongoDB Installation
MongoDB is usually installed in one of these locations:
- `C:\Program Files\MongoDB\Server\7.0\bin\`
- `C:\Program Files\MongoDB\Server\6.0\bin\`
- `C:\Program Files\MongoDB\Server\5.0\bin\`

### Start MongoDB Manually
1. Open a **new terminal/PowerShell window**
2. Navigate to MongoDB bin folder:
```bash
cd "C:\Program Files\MongoDB\Server\7.0\bin"
```

3. Create a data directory (if it doesn't exist):
```bash
mkdir C:\data\db
```

4. Start MongoDB:
```bash
.\mongod.exe --dbpath C:\data\db
```

**Keep this terminal window open** - MongoDB will run in this window.

---

## Option 3: Use MongoDB Atlas (Cloud - Easiest!)

If you don't want to deal with local MongoDB installation:

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a free cluster (M0)
4. Get your connection string
5. Update `.env` file:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/inventory_db?retryWrites=true&w=majority
```

**Advantages:**
- ✅ No local installation needed
- ✅ Always available
- ✅ Free tier available
- ✅ Automatic backups
- ✅ Works from anywhere

---

## Option 4: Install MongoDB Community Edition

If MongoDB is not installed:

1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer
3. Choose "Complete" installation
4. Check "Install MongoDB as a Service"
5. After installation, MongoDB will start automatically

---

## Verify MongoDB is Running

Once MongoDB is started, verify it's working:

```bash
# In a new terminal
mongosh
```

Or test the connection:
```bash
curl http://localhost:27017
```

You should see: `It looks like you are trying to access MongoDB over HTTP on the native driver port.`

---

## Current Status

Your MongoDB service is **stopped**. Choose one of the options above to start it.

**Recommended for quick testing:** Option 1 (if you have admin rights) or Option 3 (MongoDB Atlas)

---

## After Starting MongoDB

Once MongoDB is running, come back and run:

```bash
# Seed the database with demo data
npm run seed

# Start the backend server
npm run dev
```
