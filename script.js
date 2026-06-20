document.addEventListener('DOMContentLoaded', function(){
    const form = document.getElementById('loginForm');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const toggle = document.getElementById('togglePassword');
    const errorEl = document.getElementById('error-message');

    // Demo credentials (only client-side demo)
    const DEMO_EMAIL = 'SeismoPhilippines@gmail.com';
    const DEMO_PASS = 'SeismoPhilippines2026';

    // If already "logged in" redirect to dashboard
    try{
        if(localStorage.getItem('demo_logged_in') === 'true'){
            window.location.href = 'dashboard.html';
            return;
        }
    }catch(e){/* ignore localStorage errors */}

    toggle.addEventListener('click', () => {
        const type = password.getAttribute('type') === 'password' ? 'text' : 'password';
        password.setAttribute('type', type);
        toggle.setAttribute('aria-label', type === 'password' ? 'Show password' : 'Hide password');
    });

    form.addEventListener('submit', function(e){
        e.preventDefault();
        errorEl.style.color = '#b91c1c';
        errorEl.textContent = '';

        const emailVal = email.value.trim();
        const passVal = password.value;

        if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(emailVal)){
            errorEl.textContent = 'Please enter a valid email.';
            email.focus();
            return;
        }

        if(passVal.length < 4){
            errorEl.textContent = 'Password must be at least 4 characters.';
            password.focus();
            return;
        }

        // Demo authentication check
        if(emailVal.toLowerCase() === DEMO_EMAIL.toLowerCase() && passVal === DEMO_PASS){
            errorEl.style.color = '#16a34a';
            errorEl.textContent = 'Signing in...';
            try{ localStorage.setItem('demo_logged_in','true'); }catch(e){}
            setTimeout(()=> window.location.href = 'dashboard.html', 600);
            return;
        }

        errorEl.textContent = 'Invalid credentials.';
    });
});