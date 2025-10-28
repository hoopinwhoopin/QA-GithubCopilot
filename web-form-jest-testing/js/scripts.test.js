// js/scripts.test.js
// Integration tests for the form submission handling

const { JSDOM } = require('jsdom');

// Mock the validate.js module
const mockValidateRegistrationForm = jest.fn();
global.validateRegistrationForm = mockValidateRegistrationForm;

function setupDOM() {
  const dom = new JSDOM(`
    <!DOCTYPE html>
    <html>
    <body>
      <form id="registrationForm">
        <input type="text" id="username" name="username" value="">
        <input type="email" id="email" name="email" value="">
        <button type="submit">Submit</button>
        <div id="errorMessages"></div>
        <div id="successMessage" style="display:none;color:green;margin-top:10px;"></div>
      </form>
    </body>
    </html>
  `);
  
  global.document = dom.window.document;
  global.window = dom.window;
  
  // Load the scripts.js file content and execute it
  require('./scripts.js');
  
  return {
    form: document.getElementById('registrationForm'),
    errorDiv: document.getElementById('errorMessages'),
    successDiv: document.getElementById('successMessage'),
    usernameInput: document.getElementById('username'),
    emailInput: document.getElementById('email')
  };
}

describe('Form Submission Handling', () => {
  beforeEach(() => {
    // Reset the mock before each test
    mockValidateRegistrationForm.mockReset();
  });

  afterEach(() => {
    // Clean up DOM
    if (global.document) {
      global.document = undefined;
    }
    if (global.window) {
      global.window = undefined;
    }
  });

  test('prevents default form submission', () => {
    const { form } = setupDOM();
    mockValidateRegistrationForm.mockReturnValue([]);

    const submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    const preventDefaultSpy = jest.spyOn(submitEvent, 'preventDefault');
    
    form.dispatchEvent(submitEvent);
    
    expect(preventDefaultSpy).toHaveBeenCalled();
  });

  test('displays error messages when validation fails', () => {
    const { form, errorDiv, successDiv } = setupDOM();
    const mockErrors = ['Username is required.', 'Email is required.'];
    mockValidateRegistrationForm.mockReturnValue(mockErrors);

    const submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    form.dispatchEvent(submitEvent);

    expect(mockValidateRegistrationForm).toHaveBeenCalled();
    expect(errorDiv.style.display).toBe('block');
    expect(errorDiv.innerHTML).toContain('Username is required.');
    expect(errorDiv.innerHTML).toContain('Email is required.');
    expect(successDiv.style.display).toBe('none');
  });

  test('displays success message when validation passes', () => {
    const { form, errorDiv, successDiv } = setupDOM();
    mockValidateRegistrationForm.mockReturnValue([]); // No errors

    const submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    form.dispatchEvent(submitEvent);

    expect(mockValidateRegistrationForm).toHaveBeenCalled();
    expect(errorDiv.style.display).toBe('none');
    expect(errorDiv.innerHTML).toBe('');
    expect(successDiv.style.display).toBe('block');
    expect(successDiv.innerHTML).toBe('Form submitted successfully!');
  });

  test('clears previous error messages on successful validation', () => {
    const { form, errorDiv, successDiv } = setupDOM();
    
    // First submission with errors
    mockValidateRegistrationForm.mockReturnValue(['Username is required.']);
    let submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    form.dispatchEvent(submitEvent);
    
    expect(errorDiv.style.display).toBe('block');
    expect(errorDiv.innerHTML).toContain('Username is required.');
    
    // Second submission without errors
    mockValidateRegistrationForm.mockReturnValue([]);
    submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    form.dispatchEvent(submitEvent);
    
    expect(errorDiv.style.display).toBe('none');
    expect(errorDiv.innerHTML).toBe('');
    expect(successDiv.style.display).toBe('block');
  });

  test('clears previous success message on failed validation', () => {
    const { form, errorDiv, successDiv } = setupDOM();
    
    // First submission without errors
    mockValidateRegistrationForm.mockReturnValue([]);
    let submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    form.dispatchEvent(submitEvent);
    
    expect(successDiv.style.display).toBe('block');
    expect(successDiv.innerHTML).toBe('Form submitted successfully!');
    
    // Second submission with errors
    mockValidateRegistrationForm.mockReturnValue(['Email is invalid.']);
    submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    form.dispatchEvent(submitEvent);
    
    expect(successDiv.style.display).toBe('none');
    expect(successDiv.innerHTML).toBe('');
    expect(errorDiv.style.display).toBe('block');
  });

  test('handles multiple error messages correctly', () => {
    const { form, errorDiv } = setupDOM();
    const mockErrors = [
      'Username is required.',
      'Username must be at least 3 characters long.',
      'Email is required.',
      'Please enter a valid email address.'
    ];
    mockValidateRegistrationForm.mockReturnValue(mockErrors);

    const submitEvent = new document.defaultView.Event('submit', { bubbles: true });
    form.dispatchEvent(submitEvent);

    expect(errorDiv.innerHTML).toContain('<div>Username is required.</div>');
    expect(errorDiv.innerHTML).toContain('<div>Username must be at least 3 characters long.</div>');
    expect(errorDiv.innerHTML).toContain('<div>Email is required.</div>');
    expect(errorDiv.innerHTML).toContain('<div>Please enter a valid email address.</div>');
  });

  test('waits for DOM content to be loaded before attaching events', (done) => {
    // Test that the script waits for DOMContentLoaded
    const mockDocument = {
      addEventListener: jest.fn(),
      getElementById: jest.fn()
    };
    
    global.document = mockDocument;
    
    // Re-require the module to trigger the DOMContentLoaded listener setup
    delete require.cache[require.resolve('./scripts.js')];
    require('./scripts.js');
    
    expect(mockDocument.addEventListener).toHaveBeenCalledWith('DOMContentLoaded', expect.any(Function));
    done();
  });
});
