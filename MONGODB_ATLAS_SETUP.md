# MongoDB Atlas Setup Guide (5 Minutes)

## Step 1: Create Free Account

1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with Google/GitHub or email
3. Choose **FREE** tier (M0 Sandbox)

## Step 2: Create a Cluster

1. After login, click **"Build a Database"**
2. Choose **FREE** tier (M0)
3. Select a cloud provider (AWS recommended)
4. Choose a region close to you
5. Click **"Create Cluster"** (takes 1-3 minutes)

## Step 3: Create Database User

1. Click **"Database Access"** in left sidebar
2. Click **"Add New Database User"**
3. Choose **"Password"** authentication
4. Username: `admin`
5. Password: `admin123` (or your choice)
6. User Privileges: **"Atlas admin"**
7. Click **"Add User"**

## Step 4: Allow Network Access

1. Click **"Network Access"** in left sidebar
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
4. Click **"Confirm"**

## Step 5: Get Connection String

1. Go back to **"Database"** (left sidebar)
2. Click **"Connect"** button on your cluster
3. Choose **"Connect your application"**
4. Copy the connection string (looks like):
   ```
   mongodb+srv://admin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

## Step 6: Update Your .env File

Replace `<password>` with your actual password and update the database name:

```env
MONGODB_URI=mongodb+srv://admin:admin123@cluster0.xxxxx.mongodb.net/inventory_db?retryWrites=true&w=majority
```

**Important:** Replace:
- `admin123` with your actual password
- `cluster0.xxxxx.mongodb.net` with your actual cluster URL
- Keep `inventory_db` as the database name

## Step 7: Test Connection

Save the `.env` file, then your server (already running with `npm run dev`) will automatically reconnect!

Watch your terminal - you should see:
```
✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
📊 Database: inventory_db
```

## Step 8: Seed Database

Once connected, open a NEW terminal and run:
```bash
cd C:\Users\PC\Desktop\PRACTICE
npm run seed
```

---

## Quick Copy-Paste Template

Update your `.env` file with this (replace YOUR_CLUSTER_URL and YOUR_PASSWORD):

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration - MongoDB Atlas
MONGODB_URI=mongodb+srv://admin:YOUR_PASSWORD@YOUR_CLUSTER_URL/inventory_db?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=inventory_secret_key_2026_change_in_production
JWT_EXPIRE=7d

# CORS Configuration
CLIENT_URL=http://localhost:3000

# File Upload Configuration
MAX_FILE_SIZE=5242880
UPLOAD_PATH=./uploads
```

---

## Troubleshooting

### "Bad auth: Authentication failed"
- Check your password is correct
- Make sure you replaced `<password>` with actual password

### "IP not whitelisted"
- Go to Network Access
- Make sure "0.0.0.0/0" is added (allows all IPs)

### Connection timeout
- Check your internet connection
- Try a different region for your cluster

---

## Alternative: Fix Local MongoDB

If you prefer to fix local MongoDB instead:

1. Check MongoDB log file:
   - Usually at: `C:\Program Files\MongoDB\Server\7.0\log\mongod.log`
   - Look for the error message

2. Common fixes:
   - Delete `mongod.lock` file in data directory
   - Recreate data directory: `C:\data\db`
   - Reinstall MongoDB

But honestly, **MongoDB Atlas is easier and more reliable!** 🚀
