// js/scripts.js
// Handles form submission and uses validateRegistrationForm from validate.js

// Ensure validate.js is loaded before this script in production, or use type="module" and import if using modules.
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('registrationForm');
    const errorDiv = document.getElementById('errorMessages');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission
        const errors = validateRegistrationForm();

        const successDiv = document.getElementById('successMessage');
        if (errors.length > 0) {
            errorDiv.style.display = 'block';
            errorDiv.innerHTML = errors.map(e => `<div>${e}</div>`).join('');
            if (successDiv) {
                successDiv.style.display = 'none';
                successDiv.innerHTML = '';
            }
        } else {
            errorDiv.style.display = 'none';
            errorDiv.innerHTML = '';
            if (successDiv) {
                successDiv.style.display = 'block';
                successDiv.innerHTML = 'Form submitted successfully!';
            }
            // form.submit(); // Uncomment to allow actual submission
        }
    });
});
