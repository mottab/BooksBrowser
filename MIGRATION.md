# Migration Guide: React 0.14 to React 18.3.1

This document outlines the migration process from React 0.14 to React 18.3.1 and all related updates.

## Overview

The codebase has been completely modernized to use React 18.3.1 with functional components, hooks, and modern build tools.

## Breaking Changes

### 1. Dependencies

#### Removed
- `babel-core` (replaced with `@babel/core`)
- `babel-preset-es2015` (replaced with `@babel/preset-env`)
- `babel-preset-stage-1` (replaced with `@babel/preset-env`)
- `babel-preset-react` (replaced with `@babel/preset-react`)
- `react-addons-test-utils` (replaced with `@testing-library/react`)
- `mocha` (replaced with `jest`)
- `chai` (replaced with `jest`)
- `chai-jquery` (no longer needed)
- `jquery` (no longer needed)
- `jsdom` (now part of jest-environment-jsdom)
- `react-router` (removed as not currently used)

#### Updated
- `react`: 0.14.3 → 18.3.1
- `react-dom`: 0.14.3 → 18.3.1
- `redux`: 3.0.4 → 5.0.1
- `react-redux`: 4.3.0 → 9.1.0
- `webpack`: 1.12.9 → 5.90.3
- `webpack-dev-server`: 1.14.0 → 5.0.2
- `lodash`: 3.10.1 → 4.17.21

#### Added
- `@babel/core`: ^7.24.0
- `@babel/preset-env`: ^7.24.0
- `@babel/preset-react`: ^7.23.3
- `@testing-library/react`: ^14.2.1
- `@testing-library/jest-dom`: ^6.4.2
- `@testing-library/user-event`: ^14.5.2
- `babel-loader`: ^9.1.3
- `webpack-cli`: ^5.1.4
- `html-webpack-plugin`: ^5.6.0
- `css-loader`: ^6.10.0
- `style-loader`: ^3.3.4
- `jest`: ^29.7.0
- `jest-environment-jsdom`: ^29.7.0

### 2. Component Syntax

#### Before (Class Components)
```javascript
import React, { Component } from 'react';
import { connect } from 'react-redux';

class BookList extends Component {
  render() {
    return <div>{this.props.books.map(...)}</div>;
  }
}

export default connect(mapStateToProps, mapDispatchToProps)(BookList);
```

#### After (Functional Components with Hooks)
```javascript
import { useSelector, useDispatch } from 'react-redux';

const BookList = () => {
  const books = useSelector(state => state.books);
  const dispatch = useDispatch();
  
  return <div>{books.map(...)}</div>;
};

export default BookList;
```

### 3. Redux Connection

#### Before
```javascript
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';

function mapStateToProps(state) {
  return { books: state.books };
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators({ selectBook }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(BookList);
```

#### After
```javascript
import { useSelector, useDispatch } from 'react-redux';

const BookList = () => {
  const books = useSelector(state => state.books);
  const dispatch = useDispatch();
  
  // Use dispatch directly
  dispatch(selectBook(book));
};
```

### 4. Entry Point

#### Before
```javascript
import ReactDOM from 'react-dom';

ReactDOM.render(
  <Provider store={store}>
    <App />
  </Provider>,
  document.querySelector('.container')
);
```

#### After
```javascript
import { createRoot } from 'react-dom/client';

const container = document.querySelector('.container');
const root = createRoot(container);

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

### 5. Testing

#### Before (Mocha/Chai)
```javascript
import { expect } from 'chai';
import { renderComponent } from '../test_helper';

describe('App', () => {
  it('renders something', () => {
    const component = renderComponent(App);
    expect(component).to.exist;
  });
});
```

#### After (Jest/React Testing Library)
```javascript
import { render, screen } from '@testing-library/react';

describe('App', () => {
  it('renders the app component', () => {
    render(<App />);
    expect(screen.getByText(/Select a Book/i)).toBeInTheDocument();
  });
});
```

### 6. Webpack Configuration

#### Before (Webpack 1.x)
```javascript
module.exports = {
  module: {
    loaders: [{
      loader: 'babel',
      query: {
        presets: ['react', 'es2015', 'stage-1']
      }
    }]
  },
  resolve: {
    extensions: ['', '.js', '.jsx']
  }
};
```

#### After (Webpack 5.x)
```javascript
module.exports = {
  module: {
    rules: [{
      test: /\.(js|jsx)$/,
      use: {
        loader: 'babel-loader'
      }
    }]
  },
  resolve: {
    extensions: ['.js', '.jsx']
  }
};
```

### 7. Babel Configuration

#### Before (.babelrc or inline)
```json
{
  "presets": ["react", "es2015", "stage-1"]
}
```

#### After (babel.config.js)
```javascript
module.exports = {
  presets: [
    ['@babel/preset-env', {
      targets: {
        node: 'current',
        browsers: ['last 2 versions', 'ie >= 11']
      }
    }],
    ['@babel/preset-react', {
      runtime: 'automatic'
    }]
  ]
};
```

## Accessibility Improvements

All components now include proper ARIA attributes and keyboard navigation:

- List items are keyboard accessible with `tabIndex={0}`
- Proper `role` attributes for semantic meaning
- `aria-label` for screen reader context
- `aria-live` regions for dynamic content
- Keyboard event handlers for Enter and Space keys

## Testing Strategy

All tests have been migrated to use modern testing practices:

1. **Component Tests**: Use React Testing Library for user-centric testing
2. **Action Tests**: Test action creators return correct action objects
3. **Reducer Tests**: Test state transformations
4. **Integration Tests**: Test component interactions with Redux store

## Scripts

### Before
```json
{
  "start": "node ./node_modules/webpack-dev-server/bin/webpack-dev-server.js",
  "test": "mocha --compilers js:babel-core/register --require ./test/test_helper.js --recursive ./test"
}
```

### After
```json
{
  "start": "webpack serve --mode development",
  "build": "webpack --mode production",
  "test": "jest",
  "test:watch": "jest --watch"
}
```

## Redux Store Creation

The store creation now uses `legacy_createStore` to maintain compatibility while acknowledging Redux 5's deprecation warning. For future improvements, consider migrating to Redux Toolkit's `configureStore`.

### Current
```javascript
import { legacy_createStore as createStore } from 'redux';
```

### Future Recommendation
```javascript
import { configureStore } from '@reduxjs/toolkit';

const store = configureStore({
  reducer: rootReducer
});
```

## Files Modified

- `package.json` - Updated all dependencies
- `webpack.config.js` - Upgraded to Webpack 5 syntax
- `src/index.js` - Updated to use createRoot API
- `src/components/app.js` - Converted to functional component
- `src/containers/book-list.js` - Converted to functional component with hooks
- `src/containers/book-detail.js` - Converted to functional component with hooks
- `test/components/app_test.js` - Updated to use React Testing Library

## Files Created

- `babel.config.js` - Modern Babel configuration
- `.nvmrc` - Node version specification
- `test/setupTests.js` - Jest setup file
- `test/__mocks__/styleMock.js` - CSS mock for Jest
- `test/containers/book-list_test.js` - New comprehensive tests
- `test/containers/book-detail_test.js` - New comprehensive tests
- `test/actions/index_test.js` - Action creator tests
- `test/reducers/reducer_active_book_test.js` - Reducer tests
- `test/reducers/reducer_books_test.js` - Reducer tests
- `MIGRATION.md` - This file

## Files Removed

- `test/test_helper.js` - No longer needed with React Testing Library

## Verification Checklist

- [x] React 18.3.1 installed
- [x] React-DOM 18.3.1 installed
- [x] Redux 5.0.1 installed
- [x] React-Redux 9.1.0 installed
- [x] No class components in codebase
- [x] All components use hooks
- [x] No `connect()` HOC usage
- [x] Entry point uses `createRoot`
- [x] Webpack 5 configuration
- [x] Babel 7 configuration
- [x] Jest test setup
- [x] React Testing Library tests
- [x] Accessibility improvements
- [x] No deprecated warnings
- [x] All tests passing

## Known Issues

None at this time.

## Future Improvements

1. **TypeScript Migration**: Consider adding TypeScript for better type safety
2. **Redux Toolkit**: Migrate to Redux Toolkit for better DX and less boilerplate
3. **React Router**: Add routing if needed for multi-page functionality
4. **CSS Modules**: Consider CSS Modules or styled-components for better style encapsulation
5. **ESLint**: Add ESLint with React and accessibility plugins
6. **Prettier**: Add Prettier for consistent code formatting
7. **Husky**: Add pre-commit hooks for linting and testing
8. **CI/CD**: Set up continuous integration and deployment

## Support

For questions or issues related to this migration, please refer to:
- [React 18 Upgrade Guide](https://react.dev/blog/2022/03/08/react-18-upgrade-guide)
- [Redux 5.0 Migration Guide](https://redux.js.org/usage/migrating-to-modern-redux)
- [Webpack 5 Migration Guide](https://webpack.js.org/migrate/5/)
