// Client Application Logic
let simulationInterval = null;
let simulationStartTime = null;
let simulationDistance = 0;
let currentMode = 'walk';
let currentSpeed = 5;

// Check authentication
document.addEventListener('DOMContentLoaded', function() {
    if (!auth.isLoggedIn()) {
        window.location.href = 'login.html';
        return;
    }
    
    const user = auth.getCurrentUser();
    document.getElementById('userName').textContent = user.name;
    
    // Load user data
    loadUserProfile();
    loadTrainings();
    loadHorses();
    loadServices();
    
    // Show default section
    showSection('trainings');
});

// Section navigation
function showSection(sectionId) {
    // Hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    
    // Remove active from all nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    
    // Show selected section
    const section = document.getElementById(sectionId);
    if (section) {
        section.classList.add('active');
    }
    
    // Activate nav link
    const navLink = document.querySelector(`[onclick="showSection('${sectionId}')"]`);
    if (navLink) {
        navLink.classList.add('active');
    }
    
    // Load section-specific data
    if (sectionId === 'trainings') {
        loadTrainings();
    } else if (sectionId === 'horses') {
        loadHorses();
    } else if (sectionId === 'simulation') {
        loadHorsesForSimulation();
    }
}

// Load user profile
function loadUserProfile() {
    const user = auth.getCurrentUser();
    if (user) {
        document.getElementById('profileName').textContent = user.name;
        document.getElementById('profileEmail').textContent = user.email;
        document.getElementById('profilePhone').textContent = user.phone || '-';
    }
}

// Load user trainings
async function loadTrainings() {
    try {
        const response = await api.getBookings();
        if (response.success) {
            const user = auth.getCurrentUser();
            const userBookings = response.data.filter(b => 
                b.client.toLowerCase() === user.name.toLowerCase() || 
                b.client.toLowerCase() === user.email.toLowerCase()
            );
            
            renderTrainings(userBookings);
            document.getElementById('totalTrainings').textContent = userBookings.length;
        }
    } catch (error) {
        console.error('Error loading trainings:', error);
        showMessage('Помилка завантаження тренувань', 'error');
    }
}

function renderTrainings(bookings) {
    const container = document.getElementById('trainingsList');
    if (!container) return;
    
    if (bookings.length === 0) {
        container.innerHTML = '<div class="training-card"><p>У вас поки немає заброньованих тренувань.</p></div>';
        return;
    }
    
    container.innerHTML = bookings.map(booking => {
        const date = new Date(booking.date);
        const formattedDate = date.toLocaleDateString('uk-UA', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
        
        return `
            <div class="training-card">
                <div class="training-header">
                    <div>
                        <div class="training-title">${booking.service}</div>
                        <div class="training-date">${formattedDate} о ${booking.time}</div>
                    </div>
                    <span class="status-badge ${booking.status}">${getStatusText(booking.status)}</span>
                </div>
                <div class="training-details">
                    <div class="detail-item">
                        <span class="detail-label">Кінь</span>
                        <span class="detail-value">${booking.horseName || 'Не вказано'}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Дата</span>
                        <span class="detail-value">${booking.date}</span>
                    </div>
                    <div class="detail-item">
                        <span class="detail-label">Час</span>
                        <span class="detail-value">${booking.time}</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function getStatusText(status) {
    const statusMap = {
        'pending': 'Очікує підтвердження',
        'confirmed': 'Підтверджено',
        'cancelled': 'Скасовано'
    };
    return statusMap[status] || status;
}

// Load horses
async function loadHorses() {
    try {
        const response = await api.getHorses();
        if (response.success) {
            renderHorsesForClient(response.data);
        }
    } catch (error) {
        console.error('Error loading horses:', error);
    }
}

function renderHorsesForClient(horses) {
    const container = document.getElementById('horsesGrid');
    if (!container) return;
    
    const availableHorses = horses.filter(h => h.status === 'available');
    
    container.innerHTML = availableHorses.map(horse => {
        const colorMap = {
            'available': 'var(--pastel-mint)',
            'booked': 'var(--pastel-peach)',
            'maintenance': 'var(--pastel-yellow)'
        };
        const bgColor = colorMap[horse.status] || 'var(--pastel-pink)';
        
        return `
            <div class="horse-card">
                <div class="horse-image" style="background: ${bgColor};">
                    <div class="horse-emoji">${horse.image || '🐴'}</div>
                </div>
                <div class="horse-details">
                    <h3>${horse.name}</h3>
                    <p class="horse-breed">${horse.breed}</p>
                    <p class="horse-age">${horse.age} років</p>
                    <div class="horse-status ${horse.status}">Доступний</div>
                </div>
            </div>
        `;
    }).join('');
}

// Load horses for simulation
async function loadHorsesForSimulation() {
    try {
        const response = await api.getHorses();
        if (response.success) {
            const select = document.getElementById('simHorseSelect');
            const availableHorses = response.data.filter(h => h.status === 'available');
            
            select.innerHTML = '<option value="">-- Оберіть коня --</option>' +
                availableHorses.map(horse => 
                    `<option value="${horse.id}" data-name="${horse.name}">${horse.name} (${horse.breed})</option>`
                ).join('');
        }
    } catch (error) {
        console.error('Error loading horses for simulation:', error);
    }
}

// Select horse for simulation
function selectHorseForSimulation() {
    const select = document.getElementById('simHorseSelect');
    const selectedOption = select.options[select.selectedIndex];
    const horseName = selectedOption.getAttribute('data-name');
    
    if (horseName) {
        document.getElementById('simHorseName').textContent = horseName;
    } else {
        document.getElementById('simHorseName').textContent = 'Оберіть коня';
    }
}

// Update speed
function updateSpeed(value) {
    currentSpeed = parseInt(value);
    document.getElementById('speedValue').textContent = value;
    document.getElementById('currentSpeed').textContent = calculateSpeed() + ' км/год';
}

// Change mode
function changeMode() {
    const select = document.getElementById('modeSelect');
    currentMode = select.value;
    
    if (simulationInterval) {
        stopSimulation();
        startSimulation();
    }
}

// Calculate speed based on mode and slider
function calculateSpeed() {
    const baseSpeeds = {
        'walk': 5,
        'trot': 15,
        'canter': 30
    };
    
    const baseSpeed = baseSpeeds[currentMode] || 5;
    return Math.round(baseSpeed * (currentSpeed / 5));
}

// Start simulation
function startSimulation() {
    const horseSelect = document.getElementById('simHorseSelect');
    if (!horseSelect.value) {
        showMessage('Оберіть коня для симуляції', 'error');
        return;
    }
    
    const horseDisplay = document.querySelector('.horse-display');
    horseDisplay.classList.add(currentMode);
    
    simulationStartTime = Date.now();
    simulationDistance = 0;
    
    document.getElementById('startSimBtn').style.display = 'none';
    document.getElementById('stopSimBtn').style.display = 'inline-block';
    
    simulationInterval = setInterval(() => {
        // Update distance (meters per second)
        const speedMps = calculateSpeed() / 3.6; // Convert km/h to m/s
        simulationDistance += speedMps * 0.1; // Update every 100ms
        
        // Update time
        const elapsed = (Date.now() - simulationStartTime) / 1000;
        const minutes = Math.floor(elapsed / 60);
        const seconds = Math.floor(elapsed % 60);
        
        // Update UI
        document.getElementById('distance').textContent = Math.round(simulationDistance) + ' м';
        document.getElementById('simTime').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
        document.getElementById('currentSpeed').textContent = calculateSpeed() + ' км/год';
    }, 100);
}

// Stop simulation
function stopSimulation() {
    if (simulationInterval) {
        clearInterval(simulationInterval);
        simulationInterval = null;
    }
    
    const horseDisplay = document.querySelector('.horse-display');
    horseDisplay.classList.remove('walking', 'trotting', 'cantering');
    
    document.getElementById('startSimBtn').style.display = 'inline-block';
    document.getElementById('stopSimBtn').style.display = 'none';
}

// Load services for booking
async function loadServices() {
    try {
        const response = await api.getServices();
        if (response.success) {
            const select = document.getElementById('clientBookingService');
            select.innerHTML = '<option value="">Оберіть послугу...</option>' +
                response.data.map(service => 
                    `<option value="${service.name}">${service.name} - $${service.price}/год</option>`
                ).join('');
        }
    } catch (error) {
        console.error('Error loading services:', error);
    }
}

// Open booking modal
async function openBookingModal() {
    // Load horses
    const horsesResponse = await api.getHorses();
    if (horsesResponse.success) {
        const select = document.getElementById('clientBookingHorse');
        const availableHorses = horsesResponse.data.filter(h => h.status === 'available');
        select.innerHTML = '<option value="">Оберіть коня...</option>' +
            availableHorses.map(horse => 
                `<option value="${horse.id}">${horse.name} (${horse.breed})</option>`
            ).join('');
    }
    
    // Set default date (tomorrow)
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    document.querySelector('#bookingForm input[name="date"]').value = tomorrow.toISOString().split('T')[0];
    
    openModal('bookingModal');
}

// Handle client booking
async function handleClientBooking(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const user = auth.getCurrentUser();
    
    const time24 = formData.get('time');
    const [hours, minutes] = time24.split(':');
    const hour12 = parseInt(hours) % 12 || 12;
    const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
    const time12 = `${hour12}:${minutes} ${ampm}`;
    
    const bookingData = {
        client: user.name,
        horseId: parseInt(formData.get('horseId')),
        service: formData.get('service'),
        date: formData.get('date'),
        time: time12,
        status: 'pending'
    };
    
    try {
        const response = await api.createBooking(bookingData);
        if (response.success) {
            showMessage('Тренування успішно заброньовано!', 'success');
            closeModal('bookingModal');
            loadTrainings();
        } else {
            showMessage('Помилка: ' + (response.error || 'Не вдалося забронювати'), 'error');
        }
    } catch (error) {
        showMessage('Помилка: ' + error.message, 'error');
    }
}

// Logout
function logout() {
    if (confirm('Ви впевнені, що хочете вийти?')) {
        auth.logout();
        window.location.href = 'login.html';
    }
}

// Modal functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('show');
        document.body.style.overflow = '';
        const form = modal.querySelector('form');
        if (form) form.reset();
    }
}

// Toast message
function showMessage(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.textContent = message;
        toast.className = `toast ${type} show`;
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// Close modal on outside click
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
});

