# 🚀 Quick Start Guide

## Option 1: Use Without Server (Recommended - No Installation Needed)

**Just open `index.html` in your browser!**

1. Double-click `index.html` file
2. The app will work immediately with Mock API (localStorage)
3. All data is stored in your browser

**That's it!** No Node.js, no npm, no installation required.

---

## Option 2: Use With Express API Server (Optional)

If you want to use the full Express API server:

### Step 1: Install Node.js

Download and install Node.js from: https://nodejs.org/
- Choose the LTS (Long Term Support) version
- Follow the installation wizard
- Restart your terminal/PowerShell after installation

### Step 2: Verify Installation

Open PowerShell and run:
```powershell
node --version
npm --version
```

You should see version numbers. If you see errors, Node.js is not installed correctly.

### Step 3: Install Dependencies

```powershell
npm install express cors
```

### Step 4: Start the Server

```powershell
node server.js
```

You should see:
```
🚀 Horse Club API Server running on http://localhost:3000
📊 API endpoints available at http://localhost:3000/api
```

### Step 5: Open the App

Open your browser and go to: `http://localhost:3000`

---

## Troubleshooting

### "npm is not recognized"
- Node.js is not installed
- Install Node.js from https://nodejs.org/
- Restart PowerShell after installation

### "node is not recognized"
- Node.js is not installed or not in PATH
- Install Node.js from https://nodejs.org/
- Restart PowerShell after installation

### App works but shows "Using Mock API"
- This is normal if you opened `index.html` directly
- Mock API works perfectly without a server
- To use Express server, follow Option 2 above

### Data not saving
- Mock API saves to browser localStorage
- Clear browser data = lose data
- Express server saves to `data.json` file

---

## Which Option to Choose?

**Choose Option 1 if:**
- ✅ You want to use the app immediately
- ✅ You don't want to install anything
- ✅ You're just testing/exploring
- ✅ You don't need shared data across devices

**Choose Option 2 if:**
- ✅ You want persistent file-based storage
- ✅ You want to share data across multiple browsers/devices
- ✅ You want to integrate with other systems
- ✅ You're developing/deploying the app

---

## Need Help?

- Check `API_README.md` for API documentation
- Check `README.md` for general information
- The app works perfectly with Option 1 - no server needed!



