# Horse Club API Documentation

## Overview

The Horse Club application includes a complete REST API for managing horses, bookings, clients, and services. The API is available in two versions:

1. **Mock API (api.js)** - Works without a server, uses localStorage
2. **Express API Server (server.js)** - Full REST API server with file-based storage

## Quick Start

### Option 1: Mock API (No Server Required)

The mock API is already integrated and works immediately when you open `index.html` in a browser. It uses localStorage to store data.

### Option 2: Express API Server

1. **Install Node.js** (if not already installed)
   - Download from: https://nodejs.org/

2. **Install dependencies:**
   ```bash
   npm install express cors
   ```
   Or copy `server-package.json` to `package.json` and run:
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   node server.js
   ```

4. **Access the application:**
   - Open `http://localhost:3000` in your browser
   - API endpoints: `http://localhost:3000/api`

## API Endpoints

### Horses

- `GET /api/horses` - Get all horses
- `GET /api/horses/:id` - Get single horse
- `POST /api/horses` - Create new horse
- `PUT /api/horses/:id` - Update horse
- `DELETE /api/horses/:id` - Delete horse

**Example Request:**
```javascript
// Create horse
const response = await fetch('/api/horses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        name: 'Thunder',
        breed: 'Quarter Horse',
        age: 5,
        status: 'available'
    })
});
```

### Bookings

- `GET /api/bookings` - Get all bookings
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create new booking
- `PUT /api/bookings/:id` - Update booking
- `DELETE /api/bookings/:id` - Delete booking

**Example Request:**
```javascript
// Create booking
const response = await fetch('/api/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        date: '2024-01-20',
        time: '2:00 PM',
        client: 'John Doe',
        horseId: 1,
        service: 'Horseback Riding',
        status: 'pending'
    })
});
```

### Clients

- `GET /api/clients` - Get all clients
- `POST /api/clients` - Create new client

### Services

- `GET /api/services` - Get all services

### Statistics

- `GET /api/stats` - Get dashboard statistics

**Response:**
```json
{
    "success": true,
    "data": {
        "totalHorses": 24,
        "todayBookings": 12,
        "activeClients": 156,
        "monthlyRevenue": 8500
    }
}
```

## Using the API in JavaScript

### With Mock API (localStorage)

```javascript
// The api object is available globally
const response = await api.getHorses();
if (response.success) {
    console.log(response.data);
}

// Create a new horse
const newHorse = await api.createHorse({
    name: 'Thunder',
    breed: 'Quarter Horse',
    age: 5
});
```

### With Express Server

```javascript
// Fetch from server
const response = await fetch('/api/horses');
const data = await response.json();
console.log(data.data);

// Create new horse
const response = await fetch('/api/horses', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
        name: 'Thunder',
        breed: 'Quarter Horse',
        age: 5
    })
});
const result = await response.json();
```

## Data Storage

### Mock API
- Uses browser's `localStorage`
- Data persists across page refreshes
- Data is browser-specific

### Express Server
- Uses `data.json` file in the project root
- Data persists across server restarts
- Shared across all clients

## Response Format

All API responses follow this format:

**Success:**
```json
{
    "success": true,
    "data": { ... }
}
```

**Error:**
```json
{
    "success": false,
    "error": "Error message"
}
```

## Testing the API

### Using Browser Console

```javascript
// Test Mock API
const horses = await api.getHorses();
console.log(horses);

// Test Express API (when server is running)
const response = await fetch('http://localhost:3000/api/horses');
const data = await response.json();
console.log(data);
```

### Using curl

```bash
# Get all horses
curl http://localhost:3000/api/horses

# Create a horse
curl -X POST http://localhost:3000/api/horses \
  -H "Content-Type: application/json" \
  -d '{"name":"Thunder","breed":"Quarter Horse","age":5}'
```

## Notes

- The Mock API automatically initializes with sample data on first use
- The Express server creates `data.json` with sample data on first run
- Both APIs use the same data structure and response format
- The application automatically uses the Mock API if the server is not available



