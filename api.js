// API for Horse Club Desktop App
// Supports both Mock API (localStorage) and Express Server

class HorseClubAPI {
    constructor() {
        this.baseURL = '/api';
        this.useServer = false;
        this.checkServer();
        this.initStorage();
    }

    // Check if Express server is available
    async checkServer() {
        // Only check if we're on http/https, not file://
        if (window.location.protocol === 'file:') {
            this.useServer = false;
            console.log('Using Mock API (localStorage) - file:// protocol');
            return;
        }
        
        // Only check if we're on localhost or a server
        if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') {
            try {
                const controller = new AbortController();
                const timeoutId = setTimeout(() => controller.abort(), 1000);
                
                const response = await fetch('/api/stats', { 
                    method: 'GET',
                    signal: controller.signal
                });
                
                clearTimeout(timeoutId);
                
                if (response.ok) {
                    this.useServer = true;
                    console.log('Using Express API Server');
                    return;
                }
            } catch (error) {
                // Server not available, use Mock API
            }
        }
        
        this.useServer = false;
        console.log('Using Mock API (localStorage)');
    }

    // Generic fetch method that works with both APIs
    async fetch(endpoint, options = {}) {
        if (this.useServer) {
            // Use Express server
            try {
                const response = await fetch(`${this.baseURL}${endpoint}`, {
                    ...options,
                    headers: {
                        'Content-Type': 'application/json',
                        ...options.headers
                    }
                });
                return await response.json();
            } catch (error) {
                // Fallback to Mock API if server fails
                this.useServer = false;
                return this.mockFetch(endpoint, options);
            }
        } else {
            // Use Mock API
            return this.mockFetch(endpoint, options);
        }
    }

    // Mock API implementation
    async mockFetch(endpoint, options = {}) {
        await this.delay(300);
        
        const method = options.method || 'GET';
        const body = options.body ? JSON.parse(options.body) : null;
        
        // Parse endpoint
        const parts = endpoint.split('/').filter(p => p);
        const resource = parts[0];
        const id = parts[1] ? parseInt(parts[1]) : null;
        
        switch (method) {
            case 'GET':
                if (id) {
                    return this.getById(resource, id);
                } else {
                    return this.getAll(resource);
                }
            case 'POST':
                return this.create(resource, body);
            case 'PUT':
                return this.update(resource, id, body);
            case 'DELETE':
                return this.delete(resource, id);
            default:
                return { success: false, error: 'Method not supported' };
        }
    }
    
    getAll(resource) {
        const data = JSON.parse(localStorage.getItem(resource) || '[]');
        return { success: true, data };
    }
    
    getById(resource, id) {
        const items = JSON.parse(localStorage.getItem(resource) || '[]');
        const item = items.find(i => i.id === id);
        return item ? { success: true, data: item } : { success: false, error: 'Not found' };
    }
    
    create(resource, data) {
        const items = JSON.parse(localStorage.getItem(resource) || '[]');
        const newItem = { id: Date.now(), ...data };
        items.push(newItem);
        localStorage.setItem(resource, JSON.stringify(items));
        return { success: true, data: newItem };
    }
    
    update(resource, id, data) {
        const items = JSON.parse(localStorage.getItem(resource) || '[]');
        const index = items.findIndex(i => i.id === id);
        if (index !== -1) {
            items[index] = { ...items[index], ...data };
            localStorage.setItem(resource, JSON.stringify(items));
            return { success: true, data: items[index] };
        }
        return { success: false, error: 'Not found' };
    }
    
    delete(resource, id) {
        const items = JSON.parse(localStorage.getItem(resource) || '[]');
        const filtered = items.filter(i => i.id !== id);
        localStorage.setItem(resource, JSON.stringify(filtered));
        return { success: true };
    }

    initStorage() {
        // Initialize localStorage with default data if empty
        if (!localStorage.getItem('horses')) {
            localStorage.setItem('horses', JSON.stringify([
                { id: 1, name: 'Elegant', breed: 'Arabian', age: 8, status: 'available', image: '🐴' },
                { id: 2, name: 'Wind', breed: 'English Thoroughbred', age: 6, status: 'available', image: '🐴' },
                { id: 3, name: 'Star', breed: 'Friesian', age: 10, status: 'booked', image: '🐴' },
                { id: 4, name: 'Noble', breed: 'Andalusian', age: 7, status: 'available', image: '🐴' }
            ]));
        }

        if (!localStorage.getItem('bookings')) {
            localStorage.setItem('bookings', JSON.stringify([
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
                },
                { 
                    id: 3, 
                    date: '2024-01-16', 
                    time: '11:00 AM', 
                    client: 'Mike Johnson', 
                    horseId: 3, 
                    horseName: 'Star',
                    service: 'Professional Training', 
                    status: 'confirmed' 
                }
            ]));
        }

        if (!localStorage.getItem('clients')) {
            localStorage.setItem('clients', JSON.stringify([
                { id: 1, name: 'John Doe', email: 'john@example.com', phone: '+1 (555) 123-4567' },
                { id: 2, name: 'Jane Smith', email: 'jane@example.com', phone: '+1 (555) 234-5678' },
                { id: 3, name: 'Mike Johnson', email: 'mike@example.com', phone: '+1 (555) 345-6789' }
            ]));
        }

        if (!localStorage.getItem('services')) {
            localStorage.setItem('services', JSON.stringify([
                { id: 1, name: 'Horseback Riding', description: 'Individual and group lessons for all skill levels', price: 50, icon: '🏇' },
                { id: 2, name: "Children's Programs", description: 'Special programs for kids to learn horse care and riding', price: 40, icon: '👶' },
                { id: 3, name: 'Professional Training', description: 'Advanced courses for aspiring professional riders', price: 75, icon: '🎓' },
                { id: 4, name: 'Horse Care', description: 'Learn proper care, feeding, and interaction with horses', price: 35, icon: '🐴' }
            ]));
        }
    }

    // Simulate API delay
    delay(ms = 300) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Horses API
    async getHorses() {
        return await this.fetch('/horses');
    }

    async getHorse(id) {
        return await this.fetch(`/horses/${id}`);
    }

    async createHorse(horseData) {
        return await this.fetch('/horses', {
            method: 'POST',
            body: JSON.stringify({
                ...horseData,
                status: horseData.status || 'available'
            })
        });
    }

    async updateHorse(id, horseData) {
        return await this.fetch(`/horses/${id}`, {
            method: 'PUT',
            body: JSON.stringify(horseData)
        });
    }

    async deleteHorse(id) {
        return await this.fetch(`/horses/${id}`, {
            method: 'DELETE'
        });
    }

    // Bookings API
    async getBookings() {
        return await this.fetch('/bookings');
    }

    async getBooking(id) {
        return await this.fetch(`/bookings/${id}`);
    }

    async createBooking(bookingData) {
        // For Mock API, we need to get horse name
        if (!this.useServer) {
            const horses = JSON.parse(localStorage.getItem('horses') || '[]');
            const horse = horses.find(h => h.id === bookingData.horseId);
            bookingData.horseName = horse ? horse.name : 'Unknown';
        }
        
        return await this.fetch('/bookings', {
            method: 'POST',
            body: JSON.stringify({
                ...bookingData,
                status: bookingData.status || 'pending'
            })
        });
    }

    async updateBooking(id, bookingData) {
        return await this.fetch(`/bookings/${id}`, {
            method: 'PUT',
            body: JSON.stringify(bookingData)
        });
    }

    async deleteBooking(id) {
        return await this.fetch(`/bookings/${id}`, {
            method: 'DELETE'
        });
    }

    // Clients API
    async getClients() {
        return await this.fetch('/clients');
    }

    async createClient(clientData) {
        return await this.fetch('/clients', {
            method: 'POST',
            body: JSON.stringify(clientData)
        });
    }

    // Services API
    async getServices() {
        return await this.fetch('/services');
    }

    // Statistics API
    async getStats() {
        if (this.useServer) {
            return await this.fetch('/stats');
        } else {
            // Mock API calculation
            await this.delay();
            const horses = JSON.parse(localStorage.getItem('horses') || '[]');
            const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
            const clients = JSON.parse(localStorage.getItem('clients') || '[]');
            
            const today = new Date().toISOString().split('T')[0];
            const todayBookings = bookings.filter(b => b.date === today);
            
            return {
                success: true,
                data: {
                    totalHorses: horses.length,
                    todayBookings: todayBookings.length,
                    activeClients: clients.length,
                    monthlyRevenue: 8500
                }
            };
        }
    }
}

// Create global API instance
const api = new HorseClubAPI();

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = HorseClubAPI;
}

