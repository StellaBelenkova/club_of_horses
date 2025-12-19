# 🐴 Horse Club - Desktop Application

Modern desktop-style web application for a horse club with pastel design and full API integration.

## ✨ Features

- 🎨 Pastel color palette
- 💻 Desktop app-style interface (not a website)
- ⚡ Pure HTML/CSS/JavaScript (no dependencies)
- 🎯 Modern UI/UX design
- 🌟 Smooth animations and transitions
- 📧 Contact form
- 🔌 **Complete REST API** (Mock API + Express Server)
- 📊 Real-time data loading from API
- 💾 Data persistence (localStorage or file-based)

## 🚀 Quick Start

### Option 1: Open in Browser (Recommended - Mock API)

Simply double-click `index.html` to open in your browser - the app works immediately with Mock API using localStorage!

### Option 2: With Express API Server

1. **Install Node.js** (if not installed)
   - Download from: https://nodejs.org/

2. **Install dependencies:**
   ```bash
   npm install express cors
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```

4. **Open in browser:**
   - `http://localhost:3000`

The app will automatically use the Express API server when available, or fall back to Mock API.

## 📁 Project Structure

```
club_of_horses/
├── index.html          # Main HTML file
├── styles.css          # All styles
├── script.js           # JavaScript functionality
├── api.js              # Mock API (localStorage)
├── server.js           # Express API Server
├── server-package.json # Server dependencies
├── API_README.md       # API documentation
└── README.md           # This file
```

## 🎨 Color Palette

The project uses a pastel color palette:
- Pastel Pink: `#FFE5E5`
- Pastel Lavender: `#E8D5FF`
- Pastel Mint: `#D5FFE8`
- Pastel Peach: `#FFE8D5`
- Pastel Blue: `#D5E8FF`
- Pastel Yellow: `#FFF8D5`

## 🔌 API Features

The application includes a complete REST API:

- **Mock API (api.js)**: Works without server, uses localStorage
- **Express Server (server.js)**: Full REST API with file storage
- **Endpoints**: Horses, Bookings, Clients, Services, Statistics
- **Auto-detection**: Uses Express API if available, falls back to Mock API

See `API_README.md` for complete API documentation.

## 🛠️ Technologies

- **HTML5** - Structure
- **CSS3** - Styling with CSS variables and animations
- **Vanilla JavaScript** - No framework dependencies
- **REST API** - Mock API (localStorage) + Express Server
- **Express.js** - API server (optional)

## 📝 License

This project is created for demonstration purposes.

## 👨‍💻 Development

To make changes:
1. Edit `index.html` to change structure
2. Modify styles in `styles.css`
3. Add functionality in `script.js`
4. Update API endpoints in `api.js` or `server.js`
5. Just refresh the page in browser!

## 📚 API Documentation

See `API_README.md` for complete API documentation including:
- All available endpoints
- Request/response examples
- Usage instructions
- Testing methods

---

Made with ❤️ for Horse Club
