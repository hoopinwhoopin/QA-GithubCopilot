// js/validate.test.js
// Unit tests for validateRegistrationForm using Jest

const { JSDOM } = require('jsdom');
const { validateRegistrationForm } = require('./validate');

function setupDOM(usernameValue, emailValue) {
    const dom = new JSDOM(`
        <form id="registrationForm">
            <input type="text" id="username" value="${usernameValue || ''}">
            <input type="email" id="email" value="${emailValue || ''}">
        </form>
    `);
    global.document = dom.window.document;
}

describe('validateRegistrationForm', () => {
    afterEach(() => {
        // Clean up DOM after each test
        global.document = undefined;
    });

    describe('Username validation', () => {
        it('returns error if username is empty', () => {
            setupDOM('', 'test@example.com');
            expect(validateRegistrationForm()).toContain('Username is required.');
        });

        it('returns error if username is only whitespace', () => {
            setupDOM('   ', 'test@example.com');
            expect(validateRegistrationForm()).toContain('Username is required.');
        });

        it('returns error if username is too short (1 character)', () => {
            setupDOM('a', 'test@example.com');
            expect(validateRegistrationForm()).toContain('Username must be at least 3 characters long.');
        });

        it('returns error if username is too short (2 characters)', () => {
            setupDOM('ab', 'test@example.com');
            expect(validateRegistrationForm()).toContain('Username must be at least 3 characters long.');
        });

        it('accepts username with exactly 3 characters', () => {
            setupDOM('abc', 'test@example.com');
            const errors = validateRegistrationForm();
            expect(errors).not.toContain('Username is required.');
            expect(errors).not.toContain('Username must be at least 3 characters long.');
        });

        it('accepts long username', () => {
            setupDOM('verylongusername123', 'test@example.com');
            const errors = validateRegistrationForm();
            expect(errors).not.toContain('Username is required.');
            expect(errors).not.toContain('Username must be at least 3 characters long.');
        });

        it('trims whitespace from username', () => {
            setupDOM('  validuser  ', 'test@example.com');
            const errors = validateRegistrationForm();
            expect(errors).not.toContain('Username is required.');
            expect(errors).not.toContain('Username must be at least 3 characters long.');
        });
    });

    describe('Email validation', () => {
        it('returns error if email is empty', () => {
            setupDOM('validuser', '');
            expect(validateRegistrationForm()).toContain('Email is required.');
        });

        it('returns error if email is only whitespace', () => {
            setupDOM('validuser', '   ');
            expect(validateRegistrationForm()).toContain('Email is required.');
        });

        it('returns error if email is invalid (no @ symbol)', () => {
            setupDOM('validuser', 'invalid-email');
            expect(validateRegistrationForm()).toContain('Please enter a valid email address.');
        });

        it('returns error if email is invalid (no domain)', () => {
            setupDOM('validuser', 'test@');
            expect(validateRegistrationForm()).toContain('Please enter a valid email address.');
        });

        it('returns error if email is invalid (no username)', () => {
            setupDOM('validuser', '@example.com');
            expect(validateRegistrationForm()).toContain('Please enter a valid email address.');
        });

        it('returns error if email is invalid (no TLD)', () => {
            setupDOM('validuser', 'test@example');
            expect(validateRegistrationForm()).toContain('Please enter a valid email address.');
        });

        it('returns error if email has spaces', () => {
            setupDOM('validuser', 'test @example.com');
            expect(validateRegistrationForm()).toContain('Please enter a valid email address.');
        });

        it('accepts valid email format', () => {
            setupDOM('validuser', 'test@example.com');
            const errors = validateRegistrationForm();
            expect(errors).not.toContain('Please enter a valid email address.');
        });

        it('accepts email with subdomain', () => {
            setupDOM('validuser', 'test@mail.example.com');
            const errors = validateRegistrationForm();
            expect(errors).not.toContain('Please enter a valid email address.');
        });

        it('accepts email with numbers and special characters', () => {
            setupDOM('validuser', 'test123+tag@example-site.co.uk');
            const errors = validateRegistrationForm();
            expect(errors).not.toContain('Please enter a valid email address.');
        });

        it('trims whitespace from email', () => {
            setupDOM('validuser', '  test@example.com  ');
            const errors = validateRegistrationForm();
            expect(errors).not.toContain('Email is required.');
            expect(errors).not.toContain('Please enter a valid email address.');
        });
    });

    describe('Combined validation scenarios', () => {
        it('returns multiple errors for invalid username and email', () => {
            setupDOM('ab', 'invalid-email');
            const errors = validateRegistrationForm();
            expect(errors).toContain('Username must be at least 3 characters long.');
            expect(errors).toContain('Please enter a valid email address.');
            expect(errors).toHaveLength(2);
        });

        it('returns both required errors when both fields are empty', () => {
            setupDOM('', '');
            const errors = validateRegistrationForm();
            expect(errors).toContain('Username is required.');
            expect(errors).toContain('Email is required.');
            expect(errors).toHaveLength(2);
        });

        it('returns no errors for valid input', () => {
            setupDOM('validuser', 'test@example.com');
            expect(validateRegistrationForm()).toEqual([]);
        });

        it('returns array type even when no errors', () => {
            setupDOM('validuser', 'test@example.com');
            const result = validateRegistrationForm();
            expect(Array.isArray(result)).toBe(true);
            expect(result).toHaveLength(0);
        });
    });

    describe('Edge cases', () => {
        it('handles missing DOM elements gracefully', () => {
            // Setup DOM without the expected form elements
            const dom = new JSDOM(`<div></div>`);
            global.document = dom.window.document;
            
            expect(() => validateRegistrationForm()).toThrow();
        });

        it('handles null values in input fields', () => {
            const dom = new JSDOM(`
                <form id="registrationForm">
                    <input type="text" id="username" value="">
                    <input type="email" id="email" value="">
                </form>
            `);
            global.document = dom.window.document;
            
            // Manually set values to null to test edge case
            document.getElementById('username').value = null;
            document.getElementById('email').value = null;
            
            const errors = validateRegistrationForm();
            expect(errors).toContain('Username is required.');
            expect(errors).toContain('Email is required.');
        });
    });
});
