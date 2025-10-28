// js/validate.js
// Function to validate the registration form fields

function validateRegistrationForm() {
    const username = document.getElementById('username').value.trim();
    const email = document.getElementById('email').value.trim();
    let errors = [];

    // Username validation: must not be empty and at least 3 characters
    if (!username) {
        errors.push('Username is required.');
    } else if (username.length < 3) {
        errors.push('Username must be at least 3 characters long.');
    }

    // Email validation: must not be empty and must be a valid email format
    if (!email) {
        errors.push('Email is required.');
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        errors.push('Please enter a valid email address.');
    }

    return errors;
}

// Export for use in other scripts if needed
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateRegistrationForm };
}
