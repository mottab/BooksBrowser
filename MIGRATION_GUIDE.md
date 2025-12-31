# Migration Guide: React 0.14 to React 18 & Redux 3 to Redux 5

This guide helps developers understand the changes made during the upgrade and how to work with the new codebase.

## Table of Contents
1. [Quick Start](#quick-start)
2. [Component Patterns](#component-patterns)
3. [Redux Patterns](#redux-patterns)
4. [Testing Patterns](#testing-patterns)
5. [Common Pitfalls](#common-pitfalls)
6. [Best Practices](#best-practices)

## Quick Start

### Installation
```bash
# Remove old node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Install new dependencies
npm install

# Start development server
npm start

# Run tests
npm test
```

### Development Workflow
```bash
# Development with hot reload
npm start

# Build for production
npm run build

# Run tests
npm test

# Run tests in watch mode
npm run test:watch
```

## Component Patterns

### 1. Class Components → Functional Components

#### Before (Class Component)
```javascript
import React, { Component } from 'react';

class MyComponent extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  componentDidMount() {
    console.log('Component mounted');
  }

  handleClick = () => {
    this.setState({ count: this.state.count + 1 });
  }

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.handleClick}>Increment</button>
      </div>
    );
  }
}
```

#### After (Functional Component with Hooks)
```javascript
import { useState, useEffect } from 'react';

const MyComponent = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log('Component mounted');
  }, []);

  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={handleClick}>Increment</button>
    </div>
  );
};

export default MyComponent;
```

### 2. Lifecycle Methods → Hooks

| Class Lifecycle | Hook Equivalent |
|----------------|-----------------|
| `componentDidMount` | `useEffect(() => {}, [])` |
| `componentDidUpdate` | `useEffect(() => {})` |
| `componentWillUnmount` | `useEffect(() => { return () => {} }, [])` |
| `shouldComponentUpdate` | `React.memo()` |
| `getDerivedStateFromProps` | `useState` with props |

#### Example: componentDidMount
```javascript
// Before
componentDidMount() {
  fetchData();
}

// After
useEffect(() => {
  fetchData();
}, []); // Empty array = run once on mount
```

#### Example: componentDidUpdate
```javascript
// Before
componentDidUpdate(prevProps) {
  if (prevProps.id !== this.props.id) {
    fetchData(this.props.id);
  }
}

// After
useEffect(() => {
  fetchData(id);
}, [id]); // Run when id changes
```

#### Example: componentWillUnmount
```javascript
// Before
componentWillUnmount() {
  clearInterval(this.timer);
}

// After
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  
  return () => {
    clearInterval(timer);
  };
}, []);
```

## Redux Patterns

### 1. connect HOC → Hooks

#### Before (connect HOC)
```javascript
import { connect } from 'react-redux';
import { bindActionCreators } from 'redux';
import { myAction } from '../actions';

class MyComponent extends Component {
  render() {
    return (
      <div>
        <p>{this.props.data}</p>
        <button onClick={() => this.props.myAction()}>
          Click
        </button>
      </div>
    );
  }
}

function mapStateToProps(state) {
  return {
    data: state.data
  };
}

function mapDispatchToProps(dispatch) {
  return bindActionCreators({ myAction }, dispatch);
}

export default connect(mapStateToProps, mapDispatchToProps)(MyComponent);
```

#### After (Hooks)
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { myAction } from '../actions';

const MyComponent = () => {
  const data = useSelector((state) => state.data);
  const dispatch = useDispatch();

  const handleClick = () => {
    dispatch(myAction());
  };

  return (
    <div>
      <p>{data}</p>
      <button onClick={handleClick}>Click</button>
    </div>
  );
};

export default MyComponent;
```

### 2. Redux Store Creation

#### Before (Redux 3)
```javascript
import { createStore, applyMiddleware } from 'redux';

const store = createStore(
  reducers,
  applyMiddleware(middleware)
);
```

#### After (Redux 5)
```javascript
import { legacy_createStore as createStore, applyMiddleware } from 'redux';

const store = createStore(
  reducers,
  applyMiddleware(middleware)
);
```

**Note:** Redux 5 recommends using Redux Toolkit's `configureStore`, but we're using `legacy_createStore` for backward compatibility.

### 3. Selector Patterns

#### Basic Selector
```javascript
// Get single value
const book = useSelector((state) => state.activeBook);

// Get with default value
const books = useSelector((state) => state.books || []);

// Get with optional chaining
const title = useSelector((state) => state.activeBook?.title);
```

#### Computed Selector
```javascript
const bookCount = useSelector((state) => {
  return state.books ? state.books.length : 0;
});
```

#### Multiple Selectors
```javascript
const books = useSelector((state) => state.books);
const activeBook = useSelector((state) => state.activeBook);
const filter = useSelector((state) => state.filter);
```

## Testing Patterns

### 1. Component Testing

#### Before (react-addons-test-utils)
```javascript
import TestUtils from 'react-addons-test-utils';

const component = TestUtils.renderIntoDocument(<MyComponent />);
const button = TestUtils.findRenderedDOMComponentWithTag(component, 'button');
TestUtils.Simulate.click(button);
```

#### After (@testing-library/react)
```javascript
import { render, fireEvent } from '@testing-library/react';

const { getByRole } = render(<MyComponent />);
const button = getByRole('button');
fireEvent.click(button);
```

### 2. Redux Testing

#### Testing Connected Components
```javascript
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createTestStore } from '../test_helper';

describe('MyComponent', () => {
  it('renders with Redux state', () => {
    const store = createTestStore({
      data: 'test data'
    });

    const { getByText } = render(
      <Provider store={store}>
        <MyComponent />
      </Provider>
    );

    expect(getByText('test data')).to.exist;
  });
});
```

#### Testing Actions
```javascript
import { myAction } from '../actions';

describe('myAction', () => {
  it('creates correct action', () => {
    const expectedAction = {
      type: 'MY_ACTION',
      payload: 'data'
    };
    expect(myAction('data')).to.deep.equal(expectedAction);
  });
});
```

#### Testing Reducers
```javascript
import myReducer from '../reducers/myReducer';

describe('myReducer', () => {
  it('handles action', () => {
    const initialState = { value: 0 };
    const action = { type: 'INCREMENT', payload: 1 };
    const newState = myReducer(initialState, action);
    expect(newState.value).to.equal(1);
  });
});
```

## Common Pitfalls

### 1. Forgetting Dependencies in useEffect
```javascript
// ❌ Wrong - missing dependency
useEffect(() => {
  fetchData(id);
}, []);

// ✅ Correct - include all dependencies
useEffect(() => {
  fetchData(id);
}, [id]);
```

### 2. Mutating State Directly
```javascript
// ❌ Wrong - mutating state
const handleClick = () => {
  books.push(newBook);
  setBooks(books);
};

// ✅ Correct - create new array
const handleClick = () => {
  setBooks([...books, newBook]);
};
```

### 3. Not Handling Null/Undefined
```javascript
// ❌ Wrong - can crash if book is null
const title = book.title;

// ✅ Correct - safe access
const title = book?.title || 'Unknown';
```

### 4. Missing Error Handling
```javascript
// ❌ Wrong - no error handling
const handleClick = () => {
  dispatch(myAction());
};

// ✅ Correct - with error handling
const handleClick = () => {
  try {
    dispatch(myAction());
  } catch (error) {
    console.error('Error:', error);
  }
};
```

### 5. Incorrect useSelector Usage
```javascript
// ❌ Wrong - creating new object every render
const data = useSelector((state) => ({
  books: state.books,
  activeBook: state.activeBook
}));

// ✅ Correct - use separate selectors
const books = useSelector((state) => state.books);
const activeBook = useSelector((state) => state.activeBook);
```

## Best Practices

### 1. Component Organization
```javascript
// Import statements
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';

// Component definition
const MyComponent = () => {
  // Hooks
  const [localState, setLocalState] = useState(null);
  const reduxState = useSelector((state) => state.data);
  const dispatch = useDispatch();

  // Effects
  useEffect(() => {
    // Side effects
  }, []);

  // Event handlers
  const handleClick = () => {
    // Handle event
  };

  // Render helpers
  const renderList = () => {
    // Render logic
  };

  // Main render
  return (
    <div>
      {renderList()}
    </div>
  );
};

export default MyComponent;
```

### 2. Error Handling
```javascript
// Always wrap risky operations
const handleSubmit = async () => {
  try {
    const result = await apiCall();
    setData(result);
  } catch (error) {
    console.error('Error:', error);
    setError(error.message);
  }
};
```

### 3. Accessibility
```javascript
// Add ARIA labels and keyboard support
<button
  onClick={handleClick}
  onKeyPress={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
  aria-label="Descriptive label"
  tabIndex={0}
>
  Click me
</button>
```

### 4. Performance Optimization
```javascript
import { useMemo, useCallback } from 'react';

// Memoize expensive calculations
const expensiveValue = useMemo(() => {
  return computeExpensiveValue(data);
}, [data]);

// Memoize callbacks
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]);
```

### 5. Type Safety (if using TypeScript)
```javascript
// Define prop types
interface MyComponentProps {
  title: string;
  count?: number;
}

const MyComponent: React.FC<MyComponentProps> = ({ title, count = 0 }) => {
  return <div>{title}: {count}</div>;
};
```

## Additional Resources

- [React 18 Documentation](https://react.dev/)
- [Redux 5 Documentation](https://redux.js.org/)
- [React Hooks Documentation](https://react.dev/reference/react)
- [Testing Library Documentation](https://testing-library.com/docs/react-testing-library/intro/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

## Getting Help

If you encounter issues:

1. Check the console for error messages
2. Review this migration guide
3. Check the UPGRADE_SUMMARY.md for detailed changes
4. Review the test files for examples
5. Consult the official documentation

## Conclusion

This migration brings significant improvements:
- Better performance with React 18
- Cleaner code with hooks
- Better error handling
- Improved accessibility
- Modern testing practices

Take time to understand the new patterns, and don't hesitate to refactor incrementally.
