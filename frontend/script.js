document.addEventListener('DOMContentLoaded', () => {
    const API_URL = ''; // Keep this empty as it's served from the backend

    // --- DOM Elements ---
    const loginBtnNav = document.getElementById('login-btn-nav');
    const registerBtnNav = document.getElementById('register-btn-nav');
    const logoutBtnNav = document.getElementById('logout-btn-nav');
    const authLinks = document.getElementById('auth-links');
    const userInfo = document.getElementById('user-info');
    const userNameDisplay = document.getElementById('user-name-display');
    
    const authModal = document.getElementById('auth-modal');
    const closeModalBtn = authModal.querySelector('.close-btn');
    const loginFormContainer = document.getElementById('login-form-container');
    const registerFormContainer = document.getElementById('register-form-container');
    const showRegisterLink = document.getElementById('show-register-form');
    const showLoginLink = document.getElementById('show-login-form');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const modalStatus = document.getElementById('modal-status-message');

    // --- UI Update Functions ---
    const showModal = () => authModal.classList.remove('hidden');
    const hideModal = () => authModal.classList.add('hidden');

    const showLoginUI = (user) => {
        authLinks.classList.add('hidden');
        userInfo.classList.remove('hidden');
        userNameDisplay.textContent = `Welcome, ${user.name}`;
        hideModal();
    };

    const showLogoutUI = () => {
        authLinks.classList.remove('hidden');
        userInfo.classList.add('hidden');
    };
    
    const showModalStatus = (message, isError = false) => {
        modalStatus.textContent = message;
        modalStatus.className = isError ? 'error' : 'success';
        setTimeout(() => { modalStatus.className = 'hidden'; }, 3000);
    };

    // --- Event Listeners ---
    loginBtnNav.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.remove('hidden');
        registerFormContainer.classList.add('hidden');
        showModal();
    });

    registerBtnNav.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.add('hidden');
        registerFormContainer.classList.remove('hidden');
        showModal();
    });
    
    logoutBtnNav.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        showLogoutUI();
    });

    closeModalBtn.addEventListener('click', hideModal);
    authModal.addEventListener('click', (e) => { if (e.target === authModal) hideModal(); });
    showRegisterLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.add('hidden');
        registerFormContainer.classList.remove('hidden');
    });
    showLoginLink.addEventListener('click', (e) => {
        e.preventDefault();
        loginFormContainer.classList.remove('hidden');
        registerFormContainer.classList.add('hidden');
    });
    
    // --- API Logic ---
    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('register-name').value;
        const email = document.getElementById('register-email').value;
        const password = document.getElementById('register-password').value;
        try {
            const response = await fetch(`${API_URL}/api/users/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email }));
            showLoginUI(data);
        } catch (error) { showModalStatus(error.message, true); }
    });

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;
        try {
            const response = await fetch(`${API_URL}/api/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify({ name: data.name, email: data.email }));
            showLoginUI(data);
        } catch (error) { showModalStatus(error.message, true); }
    });

    // Check login state on page load
    const checkLoginState = () => {
        const token = localStorage.getItem('token');
        const user = JSON.parse(localStorage.getItem('user'));
        if (token && user) showLoginUI(user); else showLogoutUI();
    };
    checkLoginState();

    // --- ENHANCEMENT: Fade-in animation on scroll ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1 // Trigger when 10% of the element is visible
    });

    const elementsToAnimate = document.querySelectorAll('.fade-in');
    elementsToAnimate.forEach(el => observer.observe(el));
});