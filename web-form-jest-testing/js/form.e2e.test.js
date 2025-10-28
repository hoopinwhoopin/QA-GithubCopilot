// js/form.e2e.test.js
// End-to-end tests for the complete form functionality

const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

function loadCompleteDOM() {
  // Load the actual HTML file
  const htmlPath = path.join(__dirname, '..', 'index.html');
  const htmlContent = fs.readFileSync(htmlPath, 'utf-8');
  
  // Load CSS content
  const cssPath = path.join(__dirname, '..', 'css', 'styles.css');
  const cssContent = fs.readFileSync(cssPath, 'utf-8');
  
  // Create DOM with the actual HTML content
  const dom = new JSDOM(htmlContent, {
    resources: 'usable',
    runScripts: 'outside-only'
  });
  
  // Add CSS styles
  const styleElement = dom.window.document.createElement('style');
  styleElement.textContent = cssContent;
  dom.window.document.head.appendChild(styleElement);
  
  global.document = dom.window.document;
  global.window = dom.window;
  
  // Load the validation script
  const validatePath = path.join(__dirname, 'validate.js');
  const validateContent = fs.readFileSync(validatePath, 'utf-8');
  dom.window.eval(validateContent);
  
  // Load the main script
  const scriptsPath = path.join(__dirname, 'scripts.js');
  const scriptsContent = fs.readFileSync(scriptsPath, 'utf-8');
  
  // Trigger DOMContentLoaded and execute scripts
  const event = new dom.window.Event('DOMContentLoaded');
  dom.window.eval(scriptsContent);
  dom.window.document.dispatchEvent(event);
  
  return {
    document: dom.window.document,
    window: dom.window,
    form: dom.window.document.getElementById('registrationForm'),
    usernameInput: dom.window.document.getElementById('username'),
    emailInput: dom.window.document.getElementById('email'),
    errorDiv: dom.window.document.getElementById('errorMessages'),
    successDiv: dom.window.document.getElementById('successMessage')
  };
}

describe('Complete Form E2E Tests', () => {
  let dom;
  
  afterEach(() => {
    if (global.document) {
      global.document = undefined;
    }
    if (global.window) {
      global.window = undefined;
    }
  });

  test('complete successful form submission flow', async () => {
    dom = loadCompleteDOM();
    
    // Fill out the form with valid data
    dom.usernameInput.value = 'testuser';
    dom.emailInput.value = 'test@example.com';
    
    // Submit the form
    const submitEvent = new dom.window.Event('submit', { bubbles: true, cancelable: true });
    dom.form.dispatchEvent(submitEvent);
    
    // Check that success message is displayed
    expect(dom.successDiv.style.display).toBe('block');
    expect(dom.successDiv.innerHTML).toBe('Form submitted successfully!');
    expect(dom.errorDiv.style.display).toBe('none');
  });

  test('complete failed form submission flow with empty fields', async () => {
    dom = loadCompleteDOM();
    
    // Leave form fields empty
    dom.usernameInput.value = '';
    dom.emailInput.value = '';
    
    // Submit the form
    const submitEvent = new dom.window.Event('submit', { bubbles: true, cancelable: true });
    dom.form.dispatchEvent(submitEvent);
    
    // Check that error messages are displayed
    expect(dom.errorDiv.style.display).toBe('block');
    expect(dom.errorDiv.innerHTML).toContain('Username is required.');
    expect(dom.errorDiv.innerHTML).toContain('Email is required.');
    expect(dom.successDiv.style.display).toBe('none');
  });

  test('form submission with invalid data shows appropriate errors', async () => {
    dom = loadCompleteDOM();
    
    // Fill form with invalid data
    dom.usernameInput.value = 'ab'; // Too short
    dom.emailInput.value = 'invalid-email'; // Invalid format
    
    // Submit the form
    const submitEvent = new dom.window.Event('submit', { bubbles: true, cancelable: true });
    dom.form.dispatchEvent(submitEvent);
    
    // Check that appropriate error messages are displayed
    expect(dom.errorDiv.style.display).toBe('block');
    expect(dom.errorDiv.innerHTML).toContain('Username must be at least 3 characters long.');
    expect(dom.errorDiv.innerHTML).toContain('Please enter a valid email address.');
    expect(dom.successDiv.style.display).toBe('none');
  });

  test('form elements have correct attributes', () => {
    dom = loadCompleteDOM();
    
    // Check form structure
    expect(dom.form).toBeTruthy();
    expect(dom.form.id).toBe('registrationForm');
    
    // Check username input
    expect(dom.usernameInput).toBeTruthy();
    expect(dom.usernameInput.type).toBe('text');
    expect(dom.usernameInput.name).toBe('username');
    expect(dom.usernameInput.hasAttribute('required')).toBe(true);
    
    // Check email input
    expect(dom.emailInput).toBeTruthy();
    expect(dom.emailInput.type).toBe('email');
    expect(dom.emailInput.name).toBe('email');
    expect(dom.emailInput.hasAttribute('required')).toBe(true);
    
    // Check message containers
    expect(dom.errorDiv).toBeTruthy();
    expect(dom.errorDiv.id).toBe('errorMessages');
    expect(dom.successDiv).toBeTruthy();
    expect(dom.successDiv.id).toBe('successMessage');
  });

  test('CSS styles are properly loaded', () => {
    dom = loadCompleteDOM();
    
    // Check that styles are applied (basic check)
    const styles = dom.window.getComputedStyle(dom.document.body);
    expect(styles).toBeTruthy();
    
    // Check that container exists with expected structure
    const container = dom.document.querySelector('.container');
    expect(container).toBeTruthy();
    
    // Check that form title exists
    const title = dom.document.querySelector('h1');
    expect(title).toBeTruthy();
    expect(title.textContent).toBe('Registration Form');
  });

  test('multiple form submissions work correctly', async () => {
    dom = loadCompleteDOM();
    
    // First submission - invalid data
    dom.usernameInput.value = '';
    dom.emailInput.value = '';
    
    let submitEvent = new dom.window.Event('submit', { bubbles: true, cancelable: true });
    dom.form.dispatchEvent(submitEvent);
    
    expect(dom.errorDiv.style.display).toBe('block');
    expect(dom.successDiv.style.display).toBe('none');
    
    // Second submission - valid data
    dom.usernameInput.value = 'validuser';
    dom.emailInput.value = 'valid@example.com';
    
    submitEvent = new dom.window.Event('submit', { bubbles: true, cancelable: true });
    dom.form.dispatchEvent(submitEvent);
    
    expect(dom.errorDiv.style.display).toBe('none');
    expect(dom.successDiv.style.display).toBe('block');
    expect(dom.successDiv.innerHTML).toBe('Form submitted successfully!');
  });

  test('form prevents actual submission', async () => {
    dom = loadCompleteDOM();
    
    // Mock the form's submit method to check it's not called
    const submitSpy = jest.spyOn(dom.form, 'submit').mockImplementation(() => {});
    
    // Fill form with valid data
    dom.usernameInput.value = 'testuser';
    dom.emailInput.value = 'test@example.com';
    
    // Submit the form
    const submitEvent = new dom.window.Event('submit', { bubbles: true, cancelable: true });
    const preventDefaultSpy = jest.spyOn(submitEvent, 'preventDefault');
    
    dom.form.dispatchEvent(submitEvent);
    
    // Check that preventDefault was called and actual submit was not
    expect(preventDefaultSpy).toHaveBeenCalled();
    expect(submitSpy).not.toHaveBeenCalled();
    
    submitSpy.mockRestore();
  });
});
