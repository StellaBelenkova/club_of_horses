// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navItems = document.querySelectorAll('.nav-item');
    const windows = document.querySelectorAll('.window');
    const pageTitle = document.getElementById('pageTitle');
    
    // Page titles mapping
    const pageTitles = {
        'dashboard': 'Dashboard',
        'horses': 'Horses',
        'services': 'Services',
        'bookings': 'Bookings',
        'contacts': 'Contacts',
        'settings': 'Settings'
    };
    
    // Check authentication (optional - allow access without login)
    if (typeof auth !== 'undefined') {
        const user = auth.getCurrentUser();
        if (user) {
            // User is logged in, show user info
            const userNameEl = document.getElementById('adminUserName');
            if (userNameEl) {
                userNameEl.textContent = user.name;
            }
        }
    }
    
    // Load initial data after a short delay to ensure API is ready
    setTimeout(() => {
        loadDashboardData();
        loadHorsesData();
        loadBookingsData();
        loadServicesData();
    }, 100);
    
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all nav items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Get section name
            const section = this.getAttribute('data-section');
            
            // Hide all windows
            windows.forEach(window => window.classList.remove('active'));
            
            // Show selected window
            const targetWindow = document.getElementById(section);
            if (targetWindow) {
                targetWindow.classList.add('active');
                
                // Load data for specific section
                if (section === 'dashboard') loadDashboardData();
                else if (section === 'horses') loadHorsesData();
                else if (section === 'bookings') loadBookingsData();
                else if (section === 'services') loadServicesData();
            }
            
            // Update page title
            if (pageTitle && pageTitles[section]) {
                pageTitle.textContent = pageTitles[section];
            }
        });
    });
});

// Load Dashboard Data from API
async function loadDashboardData() {
    try {
        const statsResponse = await api.getStats();
        if (statsResponse.success) {
            updateDashboardStats(statsResponse.data);
        }
        
        const bookingsResponse = await api.getBookings();
        if (bookingsResponse.success) {
            updateRecentActivity(bookingsResponse.data);
        }
    } catch (error) {
        console.error('Error loading dashboard data:', error);
    }
}

function updateDashboardStats(stats) {
    const statCards = document.querySelectorAll('.stat-card');
    if (statCards.length >= 4) {
        statCards[0].querySelector('.stat-value').textContent = stats.totalHorses;
        statCards[1].querySelector('.stat-value').textContent = stats.todayBookings;
        statCards[2].querySelector('.stat-value').textContent = stats.activeClients;
        statCards[3].querySelector('.stat-value').textContent = '$' + (stats.monthlyRevenue / 1000).toFixed(1) + 'K';
    }
}

function updateRecentActivity(bookings) {
    const activityList = document.querySelector('.activity-list');
    if (activityList) {
        const recentBookings = bookings.slice(0, 3);
        activityList.innerHTML = recentBookings.map(booking => `
            <div class="activity-item">
                <div class="activity-icon">🏇</div>
                <div class="activity-content">
                    <div class="activity-title">Booking: ${booking.client} - ${booking.service}</div>
                    <div class="activity-time">${booking.date} at ${booking.time}</div>
                </div>
            </div>
        `).join('');
    }
}

// Load Horses Data from API
async function loadHorsesData() {
    try {
        const response = await api.getHorses();
        if (response.success) {
            renderHorses(response.data);
        }
    } catch (error) {
        console.error('Error loading horses:', error);
    }
}

function renderHorses(horses) {
    const horsesGrid = document.getElementById('horsesGrid') || document.querySelector('.horses-grid');
    if (horsesGrid) {
        const colorMap = {
            'available': 'var(--pastel-mint)',
            'booked': 'var(--pastel-peach)',
            'maintenance': 'var(--pastel-yellow)'
        };
        
        horsesGrid.innerHTML = horses.map(horse => {
            const bgColor = colorMap[horse.status] || 'var(--pastel-pink)';
            return `
                <div class="horse-card">
                    <div class="horse-image" style="background: ${bgColor};">
                        <div class="horse-emoji">${horse.image || '🐴'}</div>
                    </div>
                    <div class="horse-details">
                        <h3>${horse.name}</h3>
                        <p class="horse-breed">${horse.breed}</p>
                        <p class="horse-age">${horse.age} years old</p>
                        <div class="horse-status ${horse.status}">${horse.status.charAt(0).toUpperCase() + horse.status.slice(1)}</div>
                        <div class="horse-card-actions">
                            <button class="btn-icon-small btn-edit" onclick="editHorse(${horse.id})" title="Edit">✏️</button>
                            <button class="btn-icon-small btn-delete" onclick="deleteHorse(${horse.id})" title="Delete">🗑️</button>
                            <button class="btn-secondary" onclick="viewHorseDetails(${horse.id})">View Details</button>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
}

// Load Bookings Data from API
async function loadBookingsData() {
    try {
        const response = await api.getBookings();
        if (response.success) {
            renderBookings(response.data);
        }
    } catch (error) {
        console.error('Error loading bookings:', error);
    }
}

function renderBookings(bookings) {
    const tableBody = document.getElementById('bookingsTableBody') || document.querySelector('.bookings-table tbody');
    if (tableBody) {
        allBookings = bookings; // Store for filtering
        tableBody.innerHTML = bookings.map(booking => `
            <tr>
                <td>${booking.date}</td>
                <td>${booking.time}</td>
                <td>${booking.client}</td>
                <td>${booking.horseName || 'N/A'}</td>
                <td>${booking.service}</td>
                <td><span class="status-badge ${booking.status}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</span></td>
                <td>
                    <button class="btn-icon" onclick="editBooking(${booking.id})" title="Edit">✏️</button>
                    <button class="btn-icon" onclick="deleteBooking(${booking.id})" title="Delete">🗑️</button>
                </td>
            </tr>
        `).join('');
    }
}

// Load Services Data from API
async function loadServicesData() {
    try {
        const response = await api.getServices();
        if (response.success) {
            renderServices(response.data);
        }
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

function renderServices(services) {
    const servicesList = document.querySelector('.services-list');
    if (servicesList) {
        servicesList.innerHTML = services.map(service => `
            <div class="service-item">
                <div class="service-icon" style="background: var(--pastel-pink);">${service.icon}</div>
                <div class="service-info">
                    <h3>${service.name}</h3>
                    <p>${service.description}</p>
                    <div class="service-price">$${service.price}/hour</div>
                </div>
                <button class="btn-primary" onclick="bookService(${service.id})">Book Now</button>
            </div>
        `).join('');
    }
}

// Horse details function
async function viewHorseDetails(id) {
    const response = await api.getHorse(id);
    if (response.success) {
        const horse = response.data;
        const message = `Horse: ${horse.name} | Breed: ${horse.breed} | Age: ${horse.age} years | Status: ${horse.status.charAt(0).toUpperCase() + horse.status.slice(1)}`;
        if (window.showMessage) {
            showMessage(message, 'info');
        } else {
            alert(`Horse Details:\n\nName: ${horse.name}\nBreed: ${horse.breed}\nAge: ${horse.age} years old\nStatus: ${horse.status.charAt(0).toUpperCase() + horse.status.slice(1)}`);
        }
    } else {
        if (window.showMessage) {
            showMessage('Error loading horse details', 'error');
        } else {
            alert('Error loading horse details');
        }
    }
}

// Booking functions
async function deleteBooking(id) {
    if (confirm('Are you sure you want to delete this booking?')) {
        try {
            const response = await api.deleteBooking(id);
            if (response.success) {
                if (window.showMessage) {
                    showMessage('Booking deleted successfully!', 'success');
                }
                loadBookingsData();
                loadDashboardData();
            } else {
                if (window.showMessage) {
                    showMessage('Error deleting booking', 'error');
                }
            }
        } catch (error) {
            if (window.showMessage) {
                showMessage('Error: ' + error.message, 'error');
            }
        }
    }
}

// These functions are now in app-functions.js
// Keeping them here for backward compatibility
async function editBooking(id) {
    if (window.openBookingModal) {
        await window.openBookingModal(id);
    }
}

async function bookService(serviceId) {
    if (window.bookService) {
        await window.bookService(serviceId);
    }
}

// Form submission handler
function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    // Get form values
    const name = formData.get('name');
    const email = formData.get('email');
    const phone = formData.get('phone');
    const message = formData.get('message');
    
    // Show success message
    alert('Thank you for your message, ' + name + '! We will contact you soon.');
    
    // Reset form
    form.reset();
}

// Window controls (minimize, maximize, close) - visual only
document.addEventListener('DOMContentLoaded', function() {
    const windowControls = document.querySelectorAll('.window-controls');
    
    windowControls.forEach(controls => {
        const buttons = controls.querySelectorAll('.window-btn');
        buttons.forEach((btn, index) => {
            btn.addEventListener('click', function(e) {
                e.stopPropagation();
                // Visual feedback only - in a real app, these would control the window
                this.style.opacity = '0.5';
                setTimeout(() => {
                    this.style.opacity = '1';
                }, 200);
            });
        });
    });
});

// Smooth scrolling for any anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
