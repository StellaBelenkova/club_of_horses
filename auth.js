// Authentication System
class AuthSystem {
    constructor() {
        this.currentUser = null;
        this.initStorage();
    }

    initStorage() {
        if (!localStorage.getItem('users')) {
            // Default admin user
            localStorage.setItem('users', JSON.stringify([
                {
                    id: 1,
                    email: 'admin@horseclub.com',
                    password: 'admin123',
                    name: 'Administrator',
                    phone: '+380 (50) 000-00-00',
                    role: 'admin'
                }
            ]));
        }
    }

    // Register new user
    register(userData) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        // Check if email already exists
        if (users.find(u => u.email === userData.email)) {
            return { success: false, error: 'Користувач з таким email вже існує' };
        }
        
        const newUser = {
            id: Date.now(),
            ...userData,
            role: 'client'
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        return { success: true, data: newUser };
    }

    // Login user
    login(email, password) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        
        if (user) {
            this.currentUser = user;
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, data: user };
        }
        
        return { success: false, error: 'Невірний email або пароль' };
    }

    // Logout
    logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
    }

    // Get current user
    getCurrentUser() {
        if (this.currentUser) {
            return this.currentUser;
        }
        
        const stored = localStorage.getItem('currentUser');
        if (stored) {
            this.currentUser = JSON.parse(stored);
            return this.currentUser;
        }
        
        return null;
    }

    // Check if user is logged in
    isLoggedIn() {
        return this.getCurrentUser() !== null;
    }

    // Check if user is admin
    isAdmin() {
        const user = this.getCurrentUser();
        return user && user.role === 'admin';
    }
}

// Global auth instance
const auth = new AuthSystem();

// Login form handler
function handleLogin(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const email = formData.get('email');
    const password = formData.get('password');
    
    const result = auth.login(email, password);
    
    const messageEl = document.getElementById('loginMessage');
    if (result.success) {
        messageEl.textContent = 'Успішний вхід! Перенаправлення...';
        messageEl.className = 'message show success';
        
        setTimeout(() => {
            if (result.data.role === 'admin') {
                window.location.href = 'index.html';
            } else {
                window.location.href = 'client.html';
            }
        }, 1000);
    } else {
        messageEl.textContent = result.error || 'Помилка входу';
        messageEl.className = 'message show error';
    }
}

// Register form handler
function handleRegister(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    
    const userData = {
        name: formData.get('name'),
        email: formData.get('email'),
        phone: formData.get('phone'),
        password: formData.get('password')
    };
    
    const result = auth.register(userData);
    
    const messageEl = document.getElementById('loginMessage');
    if (result.success) {
        messageEl.textContent = 'Реєстрація успішна! Виконується вхід...';
        messageEl.className = 'message show success';
        
        // Auto login after registration
        setTimeout(() => {
            auth.login(userData.email, userData.password);
            window.location.href = 'client.html';
        }, 1000);
    } else {
        messageEl.textContent = result.error || 'Помилка реєстрації';
        messageEl.className = 'message show error';
    }
}

// Tab switching
function switchTab(tab) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.login-form').forEach(form => form.classList.remove('active'));
    
    if (tab === 'login') {
        document.querySelector('.tab-btn:first-child').classList.add('active');
        document.getElementById('loginForm').classList.add('active');
    } else {
        document.querySelector('.tab-btn:last-child').classList.add('active');
        document.getElementById('registerForm').classList.add('active');
    }
    
    document.getElementById('loginMessage').classList.remove('show');
}

// Show admin panel
function showAdminPanel() {
    window.location.href = 'index.html';
}

// Check authentication on page load
document.addEventListener('DOMContentLoaded', function() {
    // If user is already logged in and on login page, redirect
    if (auth.isLoggedIn() && window.location.pathname.includes('login.html')) {
        const user = auth.getCurrentUser();
        if (user.role === 'admin') {
            window.location.href = 'index.html';
        } else {
            window.location.href = 'client.html';
        }
    }
});

