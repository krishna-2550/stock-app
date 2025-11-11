# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
```bash
npm run install-all
```

### Step 2: Setup MongoDB
Make sure MongoDB is running on your system. If not installed:
- **macOS**: `brew install mongodb-community`
- **Windows**: Download from [mongodb.com](https://www.mongodb.com/try/download/community)
- **Linux**: `sudo apt-get install mongodb`

Start MongoDB:
```bash
mongod
```

### Step 3: Run the App
```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- Frontend app on http://localhost:3000

## 📝 First Steps

1. **Open the app**: Navigate to http://localhost:3000
2. **Add a GPS Device**: Go to "GPS Stock" → Click "+ Add New Device"
3. **Add a SIM Card**: Go to "SIM Cards" → Click "+ Add New SIM"
4. **Create a User**: Go to "Users" → Click "+ Add New User"
5. **Record a Purchase**: Go to "Purchases" → Link device, SIM, and customer

## 🎯 Key Features to Try

- **Dashboard**: View overall statistics
- **GPS Stock**: Manage your device inventory
- **SIM Management**: Track SIM cards and expiry dates
- **Renewals**: See upcoming and expired renewals
- **Service Calls**: Log and track customer issues
- **Search**: Use search filters to find specific records

## ⚙️ Configuration

If you need to change the MongoDB connection, edit `backend/.env`:
```
MONGODB_URI=mongodb://localhost:27017/gps-management
PORT=5000
```

## 🐛 Troubleshooting

**Port already in use?**
- Change PORT in `backend/.env`
- Or kill the process using the port

**MongoDB connection error?**
- Make sure MongoDB is running: `mongod`
- Check your connection string in `backend/.env`

**Frontend not loading?**
- Make sure backend is running on port 5000
- Check browser console for errors

## 📚 Need More Help?

See the full README.md for detailed documentation.

