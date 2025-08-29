// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));
}

// Form Validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const inputs = form.querySelectorAll('input[required]');
    let isValid = true;

    inputs.forEach(input => {
        if (!input.value.trim()) {
            input.style.borderColor = '#e74c3c';
            isValid = false;
        } else {
            input.style.borderColor = '#d4af37';
        }
    });

    return isValid;
}

// Login Form
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        auth.signInWithEmailAndPassword(email, password)
            .then(() => {
                alert('Login successful!');
                window.location.href = 'index.html';
            })
            .catch((error) => {
                console.error('Login error:', error);
                if (error.code === 'auth/invalid-login-credentials' || error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
                    alert('Incorrect email or password. Please try again.');
                } else {
                    alert('Login failed. Please try again.');
                }
            });
    });
}

// Signup Form
const signupForm = document.getElementById('signupForm');
if (signupForm) {
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (!email || !password) {
            alert('Please fill in all fields');
            return;
        }
        
        if (password !== confirmPassword) {
            alert('Passwords do not match!');
            return;
        }
        
        auth.createUserWithEmailAndPassword(email, password)
            .then((userCredential) => {
                console.log('User created:', userCredential.user);
                alert('Account created successfully! You are now logged in.');
                window.location.href = 'index.html';
            })
            .catch((error) => {
                console.error('Signup error:', error.code, error.message);
                if (error.code === 'auth/email-already-in-use') {
                    alert('Email already exists. Please use a different email.');
                } else if (error.code === 'auth/weak-password') {
                    alert('Password is too weak. Please use at least 6 characters.');
                } else if (error.code === 'auth/invalid-email') {
                    alert('Invalid email address.');
                } else {
                    alert('Signup failed: ' + error.message);
                }
            });
    });
}

// Forgot Password Form
const forgotForm = document.getElementById('forgotForm');
if (forgotForm) {
    forgotForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateForm('forgotForm')) {
            alert('Password reset link sent to your email!');
            window.location.href = 'login.html';
        } else {
            alert('Please enter your email address.');
        }
    });
}

// Contact Form
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const data = {
            firstName: formData.get('firstName'),
            lastName: formData.get('lastName'),
            email: formData.get('email'),
            phone: formData.get('phone'),
            service: formData.get('service'),
            message: formData.get('message')
        };
        
        db.collection('contact_messages').add({
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            phone: data.phone,
            service: data.service,
            message: data.message,
            timestamp: firebase.firestore.FieldValue.serverTimestamp()
        })
        .then(() => {
            alert('Message sent successfully!');
            contactForm.reset();
        })
        .catch(() => {
            alert('Error sending message. Please try again.');
        });
    });
}

// Check if user is logged in
auth.onAuthStateChanged((user) => {
    const loginBtn = document.querySelector('.login-btn');
    const currentPage = window.location.pathname.split('/').pop();
    const authPages = ['login.html', 'signup.html'];
    
    if (!user && !authPages.includes(currentPage)) {
        // Redirect to login if not authenticated
        window.location.href = 'login.html';
        return;
    }
    
    if (user && loginBtn) {
        loginBtn.textContent = 'Logout';
        loginBtn.href = '#';
        loginBtn.onclick = (e) => {
            e.preventDefault();
            auth.signOut().then(() => {
                alert('Logged out successfully!');
                window.location.href = 'login.html';
            });
        };
    } else if (loginBtn) {
        loginBtn.textContent = 'Login';
        loginBtn.href = 'login.html';
    }
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    checkLoginStatus();
});

// Smooth scrolling for anchor links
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

// WhatsApp contact function
function openWhatsApp(number) {
    const message = encodeURIComponent("Hello! I'm interested in ZEES LUXURY services.");
    window.open(`https://wa.me/${number}?text=${message}`, '_blank');
}