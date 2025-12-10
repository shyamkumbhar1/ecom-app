# Testing Guide

This project includes comprehensive testing setup with Jest, Supertest, and React Testing Library.

## Test Structure

```
server/
├── tests/
│   ├── setup.js                    # MongoDB Memory Server setup
│   ├── helpers/
│   │   └── testHelpers.js          # Test utility functions
│   ├── integration/                # Integration tests
│   │   └── auth.test.js
│   └── unit/                       # Unit tests
│       └── services/
│           └── authService.test.js

client/
├── src/
│   ├── setupTests.js               # Jest DOM setup
│   └── components/
│       └── __tests__/              # Component tests
│           ├── Loading.test.js
│           └── Header.test.js
```

## Running Tests

### Backend Tests

```bash
cd server

# Run all tests with coverage
npm test

# Run tests in watch mode
npm run test:watch

# Run only unit tests
npm run test:unit

# Run only integration tests
npm run test:integration
```

### Frontend Tests

```bash
cd client

# Run all tests with coverage
npm test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage
```

## Test Coverage

The project has a minimum coverage threshold of 70% for:
- Branches
- Functions
- Lines
- Statements

Coverage reports are generated in the `coverage/` directory.

## Writing Tests

### Backend Unit Tests

Test individual service functions:

```javascript
const authService = require('../../../services/authService');

describe('Auth Service', () => {
  it('should register a new user', async () => {
    const result = await authService.registerUser({
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    });
    expect(result).toHaveProperty('token');
  });
});
```

### Backend Integration Tests

Test API endpoints:

```javascript
const request = require('supertest');
const app = require('../../server');

describe('POST /api/auth/register', () => {
  it('should register a new user', async () => {
    const response = await request(app)
      .post('/api/auth/register')
      .send({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })
      .expect(201);
    
    expect(response.body.success).toBe(true);
  });
});
```

### Frontend Component Tests

Test React components:

```javascript
import { render, screen } from '@testing-library/react';
import Component from '../Component';

describe('Component', () => {
  it('should render correctly', () => {
    render(<Component />);
    expect(screen.getByText('Hello')).toBeInTheDocument();
  });
});
```

## Test Helpers

### Backend Test Helpers

Located in `server/tests/helpers/testHelpers.js`:

- `generateToken(userId)` - Generate JWT token for testing
- `createTestUser(userData)` - Create a test user
- `createTestAdmin()` - Create a test admin user

### Frontend Test Helpers

Use React Testing Library utilities:
- `render()` - Render components
- `screen` - Query DOM elements
- `userEvent` - Simulate user interactions

## Best Practices

1. **Isolation**: Each test should be independent
2. **Cleanup**: Use `afterEach` to clean up database
3. **Mocking**: Mock external services (email, payment gateway)
4. **Coverage**: Aim for at least 70% code coverage
5. **Naming**: Use descriptive test names

## Troubleshooting

### MongoDB Memory Server Issues

If tests fail with MongoDB connection errors:
- Ensure `mongodb-memory-server` is installed
- Check that tests use `require('../setup')` at the top

### Token Issues

If authentication tests fail:
- Verify JWT_SECRET is set in test environment
- Check token generation matches middleware expectations

### Coverage Not Generating

- Run `npm test` (not `npm run test:watch`)
- Check `coverage/` directory is not in `.gitignore`

