# Quick Start Guide

Get up and running with the upgraded React 18 application in minutes.

## Prerequisites

- Node.js 18.x or higher (see `.nvmrc`)
- npm 9.x or higher

## Installation

```bash
# 1. Install dependencies
npm install

# 2. Verify installation
npm list react react-dom redux react-redux
```

Expected output:
```
├── react@18.3.1
├── react-dom@18.3.1
├── react-redux@9.1.0
└── redux@5.0.1
```

## Development

```bash
# Start development server
npm start
```

The application will be available at: **http://localhost:8080**

### What to Expect
- ✅ Server starts on port 8080
- ✅ Hot module replacement enabled
- ✅ No console errors
- ✅ No deprecation warnings

## Testing

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test:watch
```

### Test Coverage
- Component tests: 6 tests
- Container tests: 8 tests
- Action tests: 1 test
- Reducer tests: 4 tests
- **Total: 19 tests**

## Production Build

```bash
# Create production build
npm run build
```

Output will be in the `dist/` directory.

## Project Structure

```
/repo
├── src/
│   ├── index.js              # Entry point (React 18 createRoot)
│   ├── components/           # Presentational components
│   │   └── app.js           # Main App component
│   ├── containers/           # Connected components
│   │   ├── book-list.js     # Book list with selection
│   │   └── book-detail.js   # Book detail display
│   ├── actions/              # Redux actions
│   │   └── index.js         # Action creators
│   └── reducers/             # Redux reducers
│       ├── index.js         # Root reducer
│       ├── reducer_books.js # Books state
│       └── reducer_active_book.js # Selected book state
├── test/                     # Test files
├── style/                    # CSS files
└── index.html               # HTML template
```

## Key Features

### Modern React Patterns
- ✅ Functional components with hooks
- ✅ `useSelector` for Redux state
- ✅ `useDispatch` for Redux actions
- ✅ Automatic JSX runtime (no React import needed)

### Accessibility
- ✅ Keyboard navigation (Tab, Enter, Space)
- ✅ ARIA labels and roles
- ✅ Screen reader support
- ✅ Semantic HTML

### Developer Experience
- ✅ Hot module replacement
- ✅ Fast refresh
- ✅ Modern testing with Jest
- ✅ React Testing Library

## Common Commands

```bash
# Development
npm start                 # Start dev server
npm test                  # Run tests
npm test:watch           # Run tests in watch mode
npm run build            # Production build

# Verification
npm list                 # List all dependencies
npm outdated            # Check for updates
npm audit               # Security audit
```

## Troubleshooting

### Port 8080 already in use
```bash
# Kill process on port 8080
lsof -ti:8080 | xargs kill -9

# Or use a different port
PORT=3000 npm start
```

### Tests failing
```bash
# Clear Jest cache
npm test -- --clearCache

# Run tests with verbose output
npm test -- --verbose
```

### Build errors
```bash
# Clean and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Node version issues
```bash
# Use nvm to switch to correct version
nvm use

# Or install the specified version
nvm install 18.19.0
nvm use 18.19.0
```

## Making Changes

### Adding a New Component

```javascript
// src/components/MyComponent.js

/**
 * MyComponent description
 * @returns {JSX.Element}
 */
const MyComponent = () => {
  return (
    <div>
      <h1>My Component</h1>
    </div>
  );
};

export default MyComponent;
```

### Using Redux State

```javascript
import { useSelector, useDispatch } from 'react-redux';
import { myAction } from '../actions';

const MyComponent = () => {
  // Get state
  const data = useSelector(state => state.myData);
  
  // Get dispatch
  const dispatch = useDispatch();
  
  // Dispatch action
  const handleClick = () => {
    dispatch(myAction(payload));
  };
  
  return <button onClick={handleClick}>Click me</button>;
};
```

### Adding Tests

```javascript
// test/components/MyComponent_test.js
import { render, screen } from '@testing-library/react';
import MyComponent from '../../src/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText(/My Component/i)).toBeInTheDocument();
  });
});
```

## Code Style

### Component Structure
```javascript
// 1. Imports
import { useSelector, useDispatch } from 'react-redux';

// 2. JSDoc comment
/**
 * Component description
 * @returns {JSX.Element}
 */

// 3. Component definition
const MyComponent = () => {
  // 4. Hooks
  const state = useSelector(state => state.data);
  const dispatch = useDispatch();
  
  // 5. Event handlers
  const handleClick = () => {
    // ...
  };
  
  // 6. Render
  return (
    <div>
      {/* JSX */}
    </div>
  );
};

// 7. Export
export default MyComponent;
```

### Accessibility Checklist
- [ ] Use semantic HTML elements
- [ ] Add ARIA labels where needed
- [ ] Ensure keyboard navigation works
- [ ] Add proper roles
- [ ] Test with screen reader

## Resources

### Documentation
- [README.md](./README.md) - Project overview
- [MIGRATION.md](./MIGRATION.md) - Migration guide
- [UPGRADE_SUMMARY.md](./UPGRADE_SUMMARY.md) - Upgrade summary
- [VERIFICATION_CHECKLIST.md](./VERIFICATION_CHECKLIST.md) - Verification steps

### External Resources
- [React 18 Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [React Testing Library](https://testing-library.com/react)
- [Jest Documentation](https://jestjs.io/)

## Getting Help

1. Check the documentation files in this repository
2. Review the test files for examples
3. Check React 18 upgrade guide
4. Check Redux 5 migration guide

## What's Next?

After getting familiar with the codebase:

1. **Explore the code** - Look at the components and tests
2. **Make changes** - Try modifying a component
3. **Run tests** - Ensure everything still works
4. **Read the docs** - Check out MIGRATION.md for details

## Success Criteria

You're ready to develop when:
- [x] `npm install` completes without errors
- [x] `npm start` launches the app successfully
- [x] `npm test` shows all tests passing
- [x] Application loads in browser without errors
- [x] You can click books and see details

---

**Happy Coding! 🚀**
