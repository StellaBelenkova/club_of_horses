// Express API Server for Horse Club
// Run with: node server.js (requires Node.js and npm install)

import express from 'express';
import cors from 'cors';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Встановлюємо правильне кодування для всіх відповідей
app.use((req, res, next) => {
    // Для HTML файлів
    if (req.path.endsWith('.html') || req.path === '/') {
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
    }
    // Для JavaScript файлів
    else if (req.path.endsWith('.js')) {
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    }
    // Для CSS файлів
    else if (req.path.endsWith('.css')) {
        res.setHeader('Content-Type', 'text/css; charset=utf-8');
    }
    next();
});

app.use(express.static('.'));

// Data storage file
const DATA_FILE = 'data.json';

// Initialize data file if it doesn't exist
function initDataFile() {
    if (!fs.existsSync(DATA_FILE)) {
        const initialData = {
            horses: [
                { id: 1, name: 'Elegant', breed: 'Arabian', age: 8, status: 'available', image: '🐴' },
                { id: 2, name: 'Wind', breed: 'English Thoroughbred', age: 6, status: 'available', image: '🐴' },
                { id: 3, name: 'Star', breed: 'Friesian', age: 10, status: 'booked', image: '🐴' },
                { id: 4, name: 'Noble', breed: 'Andalusian', age: 7, status: 'available', image: '🐴' }
            ],
            bookings: [
                { 
                    id: 1, 
                    date: '2024-01-15', 
                    time: '10:00 AM', 
                    client: 'John Doe', 
                    horseId: 1, 
                    horseName: 'Elegant',
                    service: 'Horseback Riding', 
                    status: 'confirmed' 
                },
                { 
                    id: 2, 
                    date: '2024-01-15', 
                    time: '2:00 PM', 
                    client: 'Jane Smith', 
                    horseId: 2, 
                    horseName: 'Wind',
                    service: "Children's Program", 
                    status: 'pending' 
                }
            ],
            clients: [
                { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1 (555) 123-4567' },
                { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1 (555) 234-5678' }
            ],
            services: [
                { id: 1, name: 'Horseback Riding', description: 'Individual and group lessons for all skill levels', price: 50, icon: '🏇' },
                { id: 2, name: "Children's Programs", description: 'Special programs for kids to learn horse care and riding', price: 40, icon: '👶' },
                { id: 3, name: 'Professional Training', description: 'Advanced courses for aspiring professional riders', price: 75, icon: '🎓' },
                { id: 4, name: 'Horse Care', description: 'Learn proper care, feeding, and interaction with horses', price: 35, icon: '🐴' }
            ]
        };
        fs.writeFileSync(DATA_FILE, JSON.stringify(initialData, null, 2));
    }
}

// Read data from file
function readData() {
    try {
        const data = fs.readFileSync(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        return { horses: [], bookings: [], clients: [], services: [] };
    }
}

// Write data to file
function writeData(data) {
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// Initialize data on startup
initDataFile();

// API Routes

// Get all horses
app.get('/api/horses', (req, res) => {
    const data = readData();
    res.json({ success: true, data: data.horses });
});

// Get single horse
app.get('/api/horses/:id', (req, res) => {
    const data = readData();
    const horse = data.horses.find(h => h.id === parseInt(req.params.id));
    if (horse) {
        res.json({ success: true, data: horse });
    } else {
        res.status(404).json({ success: false, error: 'Horse not found' });
    }
});

// Create horse
app.post('/api/horses', (req, res) => {
    const data = readData();
    const newHorse = {
        id: Date.now(),
        ...req.body,
        status: req.body.status || 'available'
    };
    data.horses.push(newHorse);
    writeData(data);
    res.json({ success: true, data: newHorse });
});

// Update horse
app.put('/api/horses/:id', (req, res) => {
    const data = readData();
    const index = data.horses.findIndex(h => h.id === parseInt(req.params.id));
    if (index !== -1) {
        data.horses[index] = { ...data.horses[index], ...req.body };
        writeData(data);
        res.json({ success: true, data: data.horses[index] });
    } else {
        res.status(404).json({ success: false, error: 'Horse not found' });
    }
});

// Delete horse
app.delete('/api/horses/:id', (req, res) => {
    const data = readData();
    data.horses = data.horses.filter(h => h.id !== parseInt(req.params.id));
    writeData(data);
    res.json({ success: true });
});

// Get all bookings
app.get('/api/bookings', (req, res) => {
    const data = readData();
    res.json({ success: true, data: data.bookings });
});

// Get single booking
app.get('/api/bookings/:id', (req, res) => {
    const data = readData();
    const booking = data.bookings.find(b => b.id === parseInt(req.params.id));
    if (booking) {
        res.json({ success: true, data: booking });
    } else {
        res.status(404).json({ success: false, error: 'Booking not found' });
    }
});

// Create booking
app.post('/api/bookings', (req, res) => {
    const data = readData();
    const horse = data.horses.find(h => h.id === req.body.horseId);
    const newBooking = {
        id: Date.now(),
        ...req.body,
        status: req.body.status || 'pending',
        horseName: horse ? horse.name : 'Unknown'
    };
    data.bookings.push(newBooking);
    writeData(data);
    res.json({ success: true, data: newBooking });
});

// Update booking
app.put('/api/bookings/:id', (req, res) => {
    const data = readData();
    const index = data.bookings.findIndex(b => b.id === parseInt(req.params.id));
    if (index !== -1) {
        data.bookings[index] = { ...data.bookings[index], ...req.body };
        writeData(data);
        res.json({ success: true, data: data.bookings[index] });
    } else {
        res.status(404).json({ success: false, error: 'Booking not found' });
    }
});

// Delete booking
app.delete('/api/bookings/:id', (req, res) => {
    const data = readData();
    data.bookings = data.bookings.filter(b => b.id !== parseInt(req.params.id));
    writeData(data);
    res.json({ success: true });
});

// Get all clients
app.get('/api/clients', (req, res) => {
    const data = readData();
    res.json({ success: true, data: data.clients });
});

// Create client
app.post('/api/clients', (req, res) => {
    const data = readData();
    const newClient = {
        id: Date.now(),
        ...req.body
    };
    data.clients.push(newClient);
    writeData(data);
    res.json({ success: true, data: newClient });
});

// Get all services
app.get('/api/services', (req, res) => {
    const data = readData();
    res.json({ success: true, data: data.services });
});

// Get statistics
app.get('/api/stats', (req, res) => {
    const data = readData();
    const today = new Date().toISOString().split('T')[0];
    const todayBookings = data.bookings.filter(b => b.date === today);
    
    res.json({
        success: true,
        data: {
            totalHorses: data.horses.length,
            todayBookings: todayBookings.length,
            activeClients: data.clients.length,
            monthlyRevenue: 8500
        }
    });
});

// Serve index.html for all other routes
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Horse Club API Server running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints available at http://localhost:${PORT}/api`);
});


