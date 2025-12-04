// Auto-redirect from splash screen
if (window.location.pathname.includes('splash.html')) {
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 3000);
}

// Form validation for email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Handle login form submission
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('emailInput').value;
        
        if (validateEmail(email)) {
            localStorage.setItem('userEmail', email);
            window.location.href = 'validation.html';
        } else {
            alert('Por favor, insira um e-mail válido.');
        }
    });
}

// Handle validation form submission
const validationForm = document.getElementById('validationForm');
if (validationForm) {
    validationForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const password = document.getElementById('passwordInput').value;
        
        if (password.length >= 4) {
            window.location.href = 'home.html';
        } else {
            alert('Por favor, insira sua senha.');
        }
    });
}

// Display user name on home screen
if (window.location.pathname.includes('home.html')) {
    const userEmail = localStorage.getItem('userEmail');
    if (userEmail) {
        const userName = userEmail.split('@')[0];
        const capitalizedName = userName.charAt(0).toUpperCase() + userName.slice(1);
        document.getElementById('userName').textContent = capitalizedName;
    }
}

// Back button functionality
function goBack() {
    window.history.back();
}
