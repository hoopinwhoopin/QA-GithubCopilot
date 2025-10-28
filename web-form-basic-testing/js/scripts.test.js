const { validateForm } = require('./scripts');
// Mocking DOM elements
document.body.innerHTML = `
    <form id="registrationForm">
        <input type="text" id="username" name="username">
        <input type="email" id="email" name="email">
        <div id="errorMessages"></div>
        <div id="successMessage" style="display:none;"></div>
    </form>
`;
//
describe('Form Validation', () => {
    const usernameInput = document.getElementById('username');
    const emailInput = document.getElementById('email');
    const errorMessagesDiv = document.getElementById('errorMessages');
    const successMessageDiv = document.getElementById('successMessage');
    const form = document.getElementById('registrationForm');

    beforeEach(() => {
        // Reset form fields and user messages before each test
        usernameInput.value = '';
        emailInput.value = '';
        errorMessagesDiv.innerHTML = '';
        errorMessagesDiv.style.display = 'none';
        successMessageDiv.style.display = 'none';
    });

    test('should show error if username is empty', () => {
        usernameInput.value = '';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).toContain('Username is required.');
        expect(errorMessagesDiv.style.display).toBe('block');
        expect(successMessageDiv.style.display).toBe('none');
    });

    test('should not show error if username is provided', () => {
        usernameInput.value = 'testuser';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).not.toContain('Username is required.');
        expect(successMessageDiv.style.display).toBe('block');
    });

    test('should trim whitespace in username', () => {
        usernameInput.value = '   testuser   ';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).not.toContain('Username is required.');
        expect(successMessageDiv.style.display).toBe('block');
    });

    test('should show error if both username and email are empty', () => {
        usernameInput.value = '';
        emailInput.value = '';
        validateForm();
        expect(errorMessagesDiv.innerHTML).toContain('Username is required.');
        expect(errorMessagesDiv.innerHTML).toContain('Email is required.');
        expect(successMessageDiv.style.display).toBe('none');
    });

    test('should show error if username is only whitespace', () => {
        usernameInput.value = '   ';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).toContain('Username is required.');
        expect(errorMessagesDiv.style.display).toBe('block');
        expect(successMessageDiv.style.display).toBe('none');
    });

    test('should show error if username is too short (1 char)', () => {
        usernameInput.value = 'a';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).toContain('Username must be at least 3 characters long.');
        expect(errorMessagesDiv.style.display).toBe('block');
        expect(successMessageDiv.style.display).toBe('none');
    });

    test('should show error if username is too short (2 chars)', () => {
        usernameInput.value = 'ab';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).toContain('Username must be at least 3 characters long.');
        expect(errorMessagesDiv.style.display).toBe('block');
        expect(successMessageDiv.style.display).toBe('none');
    });

    test('should not show error if username is exactly 3 chars', () => {
        usernameInput.value = 'abc';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).not.toContain('Username is required.');
        expect(errorMessagesDiv.innerHTML).not.toContain('Username must be at least 3 characters long.');
        expect(successMessageDiv.style.display).toBe('block');
    });

    test('should accept username with special characters', () => {
        usernameInput.value = 'user_name-123';
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).not.toContain('Username is required.');
        expect(errorMessagesDiv.innerHTML).not.toContain('Username must be at least 3 characters long.');
        expect(successMessageDiv.style.display).toBe('block');
    });

    test('should accept very long username', () => {
        usernameInput.value = 'a'.repeat(256);
        emailInput.value = 'test@example.com';
        validateForm();
        expect(errorMessagesDiv.innerHTML).not.toContain('Username is required.');
        expect(errorMessagesDiv.innerHTML).not.toContain('Username must be at least 3 characters long.');
        expect(successMessageDiv.style.display).toBe('block');
    });
});

// We recommend installing an extension to run jest tests.
