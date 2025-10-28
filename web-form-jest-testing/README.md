# Web Form Application

This project is a simple web application that includes a form for user input. The form collects a username and an email address, and it includes client-side validation to ensure that the inputs are correctly filled out before submission.

## Project Structure

```
web-form-app/
├── index.html              # Main HTML file containing the form
├── package.json            # Node.js dependencies and scripts
├── jest.config.js          # Jest testing configuration
├── test-setup.js           # Global test setup
├── README.md              # Project documentation
├── TESTING.md             # Testing documentation
├── css/
│   └── styles.css         # Styles for the web application
├── js/
│   ├── validate.js        # Form validation logic
│   ├── scripts.js         # Form submission handling
│   ├── validate.test.js   # Unit tests for validation
│   ├── scripts.test.js    # Integration tests for form handling
│   └── form.e2e.test.js   # End-to-end tests
└── coverage/              # Test coverage reports (generated)
```

## Prerequisites

Before running this application or tests, ensure you have:

1. **Node.js** (v14 or higher)
2. **npm** (comes with Node.js)

### Installing Node.js (if not installed):

**macOS:**
```bash
# Using Homebrew
brew install node

# Or download from https://nodejs.org/
```

**Windows/Linux:**
- Download from https://nodejs.org/
- Follow the installation instructions for your OS

## Getting Started

### 1. Install Dependencies

```bash
cd web-form-app
npm install
```

### 2. Running the Application

Open `index.html` in a web browser:
- Double-click the file, or
- Use a local server:
  ```bash
  # Using Python 3
  python -m http.server 8000
  
  # Using Node.js http-server (install with: npm install -g http-server)
  http-server
  ```

### 3. Running Tests

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run tests in watch mode
npm run test:watch

# Run specific test suites
npm run test:unit        # Unit tests only
npm run test:integration # Integration tests only
npm run test:e2e        # End-to-end tests only
```

## Features

### Form Validation
- **Username**: Required, minimum 3 characters
- **Email**: Required, valid email format
- **Real-time feedback**: Error and success messages
- **Client-side validation**: No server required

### Testing Suite
- **Unit Tests**: Test validation logic in isolation
- **Integration Tests**: Test form submission handling
- **End-to-End Tests**: Test complete user workflows
- **Coverage Reports**: Detailed code coverage analysis

## Usage

1. Fill in the username and email fields
2. Click the submit button
3. View validation messages:
   - **Success**: Green message confirming form submission
   - **Errors**: Red messages listing validation issues

## Validation Rules

### Username
- Must not be empty
- Must be at least 3 characters long
- Whitespace is trimmed automatically

### Email
- Must not be empty
- Must follow valid email format (user@domain.tld)
- Whitespace is trimmed automatically

## Technologies Used

- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Testing**: Jest, jsdom
- **Build Tools**: Node.js, npm

## Testing

This project includes comprehensive testing:

- **95%+ Code Coverage**: Ensures reliability
- **Multiple Test Types**: Unit, integration, and E2E tests
- **Continuous Integration Ready**: Tests can run in CI/CD pipelines

See [TESTING.md](TESTING.md) for detailed testing documentation.

## Development

### File Structure
- `validate.js`: Core validation logic (pure functions)
- `scripts.js`: DOM manipulation and event handling
- `*.test.js`: Test files following naming convention

### Adding New Validation Rules
1. Update `validateRegistrationForm()` in `validate.js`
2. Add corresponding tests in `validate.test.js`
3. Update integration tests if needed

### Code Quality
- Tests must pass before deployment
- Maintain high test coverage
- Follow existing code style and patterns

## Browser Compatibility

- **Modern browsers**: Chrome, Firefox, Safari, Edge
- **ES6+ features**: Uses modern JavaScript
- **No external dependencies**: Pure vanilla JavaScript

## License

This project is open-source and available under the MIT License.