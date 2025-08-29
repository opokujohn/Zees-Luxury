// Authentication guard - runs before other scripts
(function() {
    // Check if Firebase is loaded
    if (typeof firebase === 'undefined') {
        return;
    }
    
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const publicPages = ['login.html', 'signup.html'];
    
    // Skip auth check for public pages
    if (publicPages.includes(currentPage)) {
        return;
    }
    
    // Check authentication state
    firebase.auth().onAuthStateChanged((user) => {
        if (!user) {
            // User not logged in, redirect to login
            window.location.href = 'login.html';
        }
    });
})();