const API_BASE_URL = 'http://localhost:8080/api';
let isSignupMode = false;

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('authForm').addEventListener('submit', handleAuth);
    document.getElementById('togglePassword').addEventListener('click', togglePasswordVisibility);
});

function toggleAuthMode() {
    isSignupMode = !isSignupMode;
    const authTitle = document.getElementById('authTitle');
    const submitText = document.getElementById('submitText');
    const toggleText = document.getElementById('toggleText');
    const toggleLink = document.getElementById('toggleLink');
    const usernameField = document.getElementById('usernameField');
    const emailInput = document.getElementById('email');
    
    if (isSignupMode) {
        authTitle.textContent = 'Sign Up';
        submitText.textContent = 'Sign Up';
        toggleText.textContent = 'Already have an account?';
        toggleLink.textContent = 'Login';
        usernameField.style.display = 'block';
        document.getElementById('username').required = true;
    } else {
        authTitle.textContent = 'Login';
        submitText.textContent = 'Login';
        toggleText.textContent = "Don't have an account?";
        toggleLink.textContent = 'Sign Up';
        usernameField.style.display = 'none';
        document.getElementById('username').required = false;
        emailInput.placeholder = 'Enter email or username';
    }
    
    // Clear form
    document.getElementById('authForm').reset();
}

async function handleAuth(e) {
    e.preventDefault();
    
    const submitBtn = e.target.querySelector('button[type="submit"]');
    const submitText = document.getElementById('submitText');
    const loadingSpinner = document.getElementById('loadingSpinner');
    
    // Show loading
    submitBtn.disabled = true;
    submitText.classList.add('d-none');
    loadingSpinner.classList.remove('d-none');
    
    try {
        if (isSignupMode) {
            await handleSignup();
        } else {
            await handleLogin();
        }
    } catch (error) {
        showAlert('Error', error.message, 'danger');
    } finally {
        // Hide loading
        submitBtn.disabled = false;
        submitText.classList.remove('d-none');
        loadingSpinner.classList.add('d-none');
    }
}

async function handleLogin() {
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    if (!email || !password) {
        throw new Error('Please fill in all fields');
    }
    
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            emailOrUsername: email,
            password: password
        })
    });
    
    const data = await response.text();
    
    if (!response.ok) {
        throw new Error(data || 'Login failed');
    }
    
    const result = JSON.parse(data);
    
    if (result.success) {
        // Store user info
        localStorage.setItem('user', JSON.stringify(result.user));
        showAlert('Success', 'Login successful! Redirecting...', 'success');
        
        // Redirect to main app
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        throw new Error('Login failed');
    }
}

async function handleSignup() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    
    if (!username || !email || !password) {
        throw new Error('Please fill in all fields');
    }
    
    if (password.length < 6) {
        throw new Error('Password must be at least 6 characters long');
    }
    
    const response = await fetch(`${API_BASE_URL}/auth/signup`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username: username,
            email: email,
            password: password
        })
    });
    
    const data = await response.text();
    
    if (!response.ok) {
        throw new Error(data || 'Signup failed');
    }
    
    const result = JSON.parse(data);
    
    if (result.success) {
        showAlert('Success', 'Account created successfully! Please login.', 'success');
        
        // Switch to login mode
        setTimeout(() => {
            if (isSignupMode) {
                toggleAuthMode();
            }
        }, 1500);
    } else {
        throw new Error('Signup failed');
    }
}

function showAlert(title, message, type = 'info') {
    document.getElementById('alertTitle').textContent = title;
    document.getElementById('alertMessage').textContent = message;
    
    const modal = document.getElementById('alertModal');
    const modalElement = new bootstrap.Modal(modal);
    modalElement.show();
}

function togglePasswordVisibility() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.getElementById('togglePassword');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.classList.remove('fa-eye');
        toggleIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        toggleIcon.classList.remove('fa-eye-slash');
        toggleIcon.classList.add('fa-eye');
    }
}