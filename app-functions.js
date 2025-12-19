// Full Application Functions
// This file contains all CRUD operations and modal management

let allHorses = [];
let allBookings = [];
let allServices = [];
let allClients = [];

// Modal Management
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
        // Reset form
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
            // Clear hidden ID fields
            const idInput = form.querySelector('input[type="hidden"][name="id"]');
            if (idInput) idInput.value = '';
        }
    }
}

// Close modal when clicking outside
document.addEventListener('click', function(event) {
    if (event.target.classList.contains('modal')) {
        closeModal(event.target.id);
    }
});

// Toast Notifications
function showMessage(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Horse Management
async function openHorseModal(horseId = null) {
    const form = document.getElementById('horseForm');
    const title = document.getElementById('horseModalTitle');
    const idInput = document.getElementById('horseId');
    
    if (horseId) {
        // Edit mode
        title.textContent = 'Edit Horse';
        const response = await api.getHorse(horseId);
        if (response.success) {
            const horse = response.data;
            form.name.value = horse.name;
            form.breed.value = horse.breed;
            form.age.value = horse.age;
            form.status.value = horse.status;
            form.image.value = horse.image || '🐴';
            idInput.value = horse.id;
        }
    } else {
        // Add mode
        title.textContent = 'Add Horse';
        form.reset();
        idInput.value = '';
        form.image.value = '🐴';
    }
    
    openModal('horseModal');
}

async function handleHorseSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const id = formData.get('id');
    
    const horseData = {
        name: formData.get('name'),
        breed: formData.get('breed'),
        age: parseInt(formData.get('age')),
        status: formData.get('status'),
        image: formData.get('image') || '🐴'
    };
    
    try {
        let response;
        if (id) {
            // Update
            response = await api.updateHorse(id, horseData);
            showMessage('Horse updated successfully!', 'success');
        } else {
            // Create
            response = await api.createHorse(horseData);
            showMessage('Horse added successfully!', 'success');
        }
        
        if (response.success) {
            closeModal('horseModal');
            loadHorsesData();
            loadDashboardData(); // Refresh stats
        } else {
            showMessage('Error: ' + (response.error || 'Failed to save horse'), 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

async function deleteHorse(id) {
    if (confirm('Are you sure you want to delete this horse? This action cannot be undone.')) {
        try {
            const response = await api.deleteHorse(id);
            if (response.success) {
                showMessage('Horse deleted successfully!', 'success');
                loadHorsesData();
                loadDashboardData();
            } else {
                showMessage('Error deleting horse', 'error');
            }
        } catch (error) {
            showMessage('Error: ' + error.message, 'error');
        }
    }
}

async function editHorse(id) {
    await openHorseModal(id);
}

// Booking Management
async function openBookingModal(bookingId = null) {
    const form = document.getElementById('bookingForm');
    const title = document.getElementById('bookingModalTitle');
    const idInput = document.getElementById('bookingId');
    
    // Load horses for dropdown
    const horsesResponse = await api.getHorses();
    const horseSelect = document.getElementById('bookingHorseId');
    if (horsesResponse.success) {
        horseSelect.innerHTML = '<option value="">Select a horse...</option>' +
            horsesResponse.data.map(horse => 
                `<option value="${horse.id}">${horse.name} (${horse.breed})</option>`
            ).join('');
    }
    
    // Load services for dropdown
    const servicesResponse = await api.getServices();
    const serviceSelect = document.getElementById('bookingService');
    if (servicesResponse.success) {
        serviceSelect.innerHTML = '<option value="">Select a service...</option>' +
            servicesResponse.data.map(service => 
                `<option value="${service.name}">${service.name} - $${service.price}/hour</option>`
            ).join('');
    }
    
    if (bookingId) {
        // Edit mode
        title.textContent = 'Edit Booking';
        const response = await api.getBooking(bookingId);
        if (response.success) {
            const booking = response.data;
            form.client.value = booking.client;
            form.horseId.value = booking.horseId;
            form.service.value = booking.service;
            form.date.value = booking.date;
            // Convert time format
            const timeParts = booking.time.split(' ');
            const time24 = convertTo24Hour(timeParts[0], timeParts[1]);
            form.time.value = time24;
            form.status.value = booking.status;
            idInput.value = booking.id;
        }
    } else {
        // Add mode
        title.textContent = 'Create Booking';
        form.reset();
        idInput.value = '';
        // Set default date to today
        form.date.value = new Date().toISOString().split('T')[0];
    }
    
    openModal('bookingModal');
}

function convertTo24Hour(time, ampm) {
    let [hours, minutes] = time.split(':');
    hours = parseInt(hours);
    if (ampm === 'PM' && hours !== 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
    return `${hours.toString().padStart(2, '0')}:${minutes}`;
}

async function handleBookingSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const id = formData.get('id');
    
    // Convert time to 12-hour format
    const time24 = formData.get('time');
    const [hours, minutes] = time24.split(':');
    const hour12 = parseInt(hours) % 12 || 12;
    const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
    const time12 = `${hour12}:${minutes} ${ampm}`;
    
    const bookingData = {
        client: formData.get('client'),
        horseId: parseInt(formData.get('horseId')),
        service: formData.get('service'),
        date: formData.get('date'),
        time: time12,
        status: formData.get('status')
    };
    
    try {
        let response;
        if (id) {
            // Update
            response = await api.updateBooking(id, bookingData);
            showMessage('Booking updated successfully!', 'success');
        } else {
            // Create
            response = await api.createBooking(bookingData);
            showMessage('Booking created successfully!', 'success');
        }
        
        if (response.success) {
            closeModal('bookingModal');
            loadBookingsData();
            loadDashboardData();
        } else {
            showMessage('Error: ' + (response.error || 'Failed to save booking'), 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

async function editBooking(id) {
    await openBookingModal(id);
}

// Service Booking
async function bookService(serviceId) {
    const servicesResponse = await api.getServices();
    if (!servicesResponse.success) {
        showMessage('Error loading services', 'error');
        return;
    }
    
    const service = servicesResponse.data.find(s => s.id === serviceId);
    if (!service) {
        showMessage('Service not found', 'error');
        return;
    }
    
    // Populate service booking modal
    document.getElementById('serviceBookingName').value = service.name;
    document.getElementById('serviceBookingPrice').value = `$${service.price}/hour`;
    document.getElementById('serviceBookingServiceId').value = service.id;
    document.getElementById('serviceBookingServiceName').value = service.name;
    
    // Load horses
    const horsesResponse = await api.getHorses();
    const horseSelect = document.querySelector('#serviceBookingForm select[name="horseId"]');
    if (horsesResponse.success) {
        const availableHorses = horsesResponse.data.filter(h => h.status === 'available');
        horseSelect.innerHTML = '<option value="">Select a horse...</option>' +
            availableHorses.map(horse => 
                `<option value="${horse.id}">${horse.name} (${horse.breed})</option>`
            ).join('');
    }
    
    // Set default date
    const dateInput = document.querySelector('#serviceBookingForm input[name="date"]');
    dateInput.value = new Date().toISOString().split('T')[0];
    
    openModal('serviceBookingModal');
}

async function handleServiceBookingSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const time24 = formData.get('time');
    const [hours, minutes] = time24.split(':');
    const hour12 = parseInt(hours) % 12 || 12;
    const ampm = parseInt(hours) >= 12 ? 'PM' : 'AM';
    const time12 = `${hour12}:${minutes} ${ampm}`;
    
    const bookingData = {
        client: formData.get('client'),
        horseId: parseInt(formData.get('horseId')),
        service: formData.get('service'),
        date: formData.get('date'),
        time: time12,
        status: 'pending'
    };
    
    try {
        const response = await api.createBooking(bookingData);
        if (response.success) {
            showMessage('Service booked successfully!', 'success');
            closeModal('serviceBookingModal');
            loadBookingsData();
            loadDashboardData();
        } else {
            showMessage('Error: ' + (response.error || 'Failed to create booking'), 'error');
        }
    } catch (error) {
        showMessage('Error: ' + error.message, 'error');
    }
}

// Client Management
async function openClientModal() {
    showMessage('Client management feature coming soon!', 'info');
    // TODO: Implement client modal
}

// Search and Filter
function filterHorses() {
    const searchTerm = document.getElementById('horseSearch').value.toLowerCase();
    const horsesGrid = document.getElementById('horsesGrid');
    
    if (!horsesGrid) return;
    
    const cards = horsesGrid.querySelectorAll('.horse-card');
    cards.forEach(card => {
        const name = card.querySelector('h3').textContent.toLowerCase();
        const breed = card.querySelector('.horse-breed').textContent.toLowerCase();
        const text = name + ' ' + breed;
        
        if (text.includes(searchTerm)) {
            card.style.display = '';
        } else {
            card.style.display = 'none';
        }
    });
}

function filterBookings() {
    const searchTerm = document.getElementById('bookingSearch').value.toLowerCase();
    const tableBody = document.getElementById('bookingsTableBody');
    
    if (!tableBody) return;
    
    const rows = tableBody.querySelectorAll('tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        if (text.includes(searchTerm)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
}

// Update render functions to include action buttons
function renderHorsesWithActions(horses) {
    const horsesGrid = document.getElementById('horsesGrid') || document.querySelector('.horses-grid');
    if (horsesGrid) {
        allHorses = horses; // Store for filtering
        horsesGrid.innerHTML = horses.map(horse => {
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

// Override the original renderHorses function
const originalRenderHorses = window.renderHorses;
window.renderHorses = function(horses) {
    renderHorsesWithActions(horses);
};

// Make functions globally available
window.openHorseModal = openHorseModal;
window.openBookingModal = openBookingModal;
window.openClientModal = openClientModal;
window.bookService = bookService;
window.closeModal = closeModal;
window.showMessage = showMessage;
window.deleteHorse = deleteHorse;
window.editHorse = editHorse;
window.editBooking = editBooking;
window.filterHorses = filterHorses;
window.filterBookings = filterBookings;
window.handleHorseSubmit = handleHorseSubmit;
window.handleBookingSubmit = handleBookingSubmit;
window.handleServiceBookingSubmit = handleServiceBookingSubmit;

