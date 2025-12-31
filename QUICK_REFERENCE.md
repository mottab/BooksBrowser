# Quick Reference Card

## 🚀 Common Commands

```bash
# Install dependencies
npm install

# Start development server (http://localhost:8080)
npm start

# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Build for production
npm run build
```

## 📝 Code Patterns

### Functional Component
```javascript
const MyComponent = () => {
  return <div>Hello</div>;
};

export default MyComponent;
```

### Component with State
```javascript
import { useState } from 'react';

const MyComponent = () => {
  const [count, setCount] = useState(0);
  
  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
};
```

### Component with Effect
```javascript
import { useEffect } from 'react';

const MyComponent = () => {
  useEffect(() => {
    // Runs on mount
    console.log('Mounted');
    
    return () => {
      // Cleanup on unmount
      console.log('Unmounted');
    };
  }, []); // Empty array = run once
  
  return <div>Component</div>;
};
```

### Redux Connected Component
```javascript
import { useSelector, useDispatch } from 'react-redux';
import { myAction } from '../actions';

const MyComponent = () => {
  // Get state
  const data = useSelector((state) => state.data);
  
  // Get dispatch
  const dispatch = useDispatch();
  
  // Dispatch action
  const handleClick = () => {
    dispatch(myAction());
  };
  
  return (
    <button onClick={handleClick}>
      {data}
    </button>
  );
};
```

### Error Handling
```javascript
const MyComponent = () => {
  const handleClick = () => {
    try {
      // Risky operation
      doSomething();
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  return <button onClick={handleClick}>Click</button>;
};
```

### Safe Data Access
```javascript
const MyComponent = () => {
  const book = useSelector((state) => state?.activeBook);
  
  // Safe access with optional chaining
  const title = book?.title || 'Unknown';
  
  // Safe access with fallback
  const pages = book?.pages ?? 'N/A';
  
  return (
    <div>
      <div>Title: {title}</div>
      <div>Pages: {pages}</div>
    </div>
  );
};
```

### Accessibility
```javascript
const MyComponent = () => {
  const handleClick = () => {
    // Handle click
  };
  
  return (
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
  );
};
```

## 🧪 Testing Patterns

### Basic Test
```javascript
import { expect } from '../test_helper';
import { render } from '@testing-library/react';
import MyComponent from '../../src/components/MyComponent';

describe('MyComponent', () => {
  it('renders without crashing', () => {
    const { container } = render(<MyComponent />);
    expect(container).to.exist;
  });
});
```

### Test with Redux
```javascript
import { expect, createTestStore } from '../test_helper';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import MyComponent from '../../src/components/MyComponent';

describe('MyComponent', () => {
  it('renders with Redux state', () => {
    const store = createTestStore({ data: 'test' });
    
    const { container } = render(
      <Provider store={store}>
        <MyComponent />
      </Provider>
    );
    
    expect(container.textContent).to.include('test');
  });
});
```

### Test User Interaction
```javascript
import { render, fireEvent } from '@testing-library/react';

it('handles click', () => {
  const { getByRole } = render(<MyComponent />);
  const button = getByRole('button');
  
  fireEvent.click(button);
  
  // Assert result
});
```

## 🎯 Redux Patterns

### Action Creator
```javascript
export const MY_ACTION = 'MY_ACTION';

export function myAction(payload) {
  return {
    type: MY_ACTION,
    payload
  };
}
```

### Reducer
```javascript
import { MY_ACTION } from '../actions';

export default function myReducer(state = initialState, action) {
  if (!action || !action.type) {
    return state;
  }
  
  switch (action.type) {
    case MY_ACTION:
      return { ...state, data: action.payload };
    default:
      return state;
  }
}
```

## 🔧 Hooks Reference

### useState
```javascript
const [value, setValue] = useState(initialValue);
```

### useEffect
```javascript
// Run once on mount
useEffect(() => {}, []);

// Run when dependency changes
useEffect(() => {}, [dependency]);

// Run on every render
useEffect(() => {});

// Cleanup
useEffect(() => {
  return () => { /* cleanup */ };
}, []);
```

### useSelector
```javascript
const value = useSelector((state) => state.value);
```

### useDispatch
```javascript
const dispatch = useDispatch();
dispatch(myAction());
```

### useMemo
```javascript
const memoizedValue = useMemo(() => {
  return expensiveCalculation(a, b);
}, [a, b]);
```

### useCallback
```javascript
const memoizedCallback = useCallback(() => {
  doSomething(a, b);
}, [a, b]);
```

## 📁 File Locations

```
src/
├── components/       # Presentational components
├── containers/       # Connected components
├── actions/          # Action creators
├── reducers/         # Reducers
└── utils/            # Utility functions

test/
├── components/       # Component tests
├── actions/          # Action tests
└── reducers/         # Reducer tests
```

## 🐛 Common Issues

### Issue: Component not updating
**Solution**: Check useEffect dependencies
```javascript
// ❌ Wrong
useEffect(() => {
  fetchData(id);
}, []);

// ✅ Correct
useEffect(() => {
  fetchData(id);
}, [id]);
```

### Issue: Cannot read property of undefined
**Solution**: Use optional chaining
```javascript
// ❌ Wrong
const title = book.title;

// ✅ Correct
const title = book?.title || 'Unknown';
```

### Issue: State not updating
**Solution**: Don't mutate state
```javascript
// ❌ Wrong
items.push(newItem);
setItems(items);

// ✅ Correct
setItems([...items, newItem]);
```

## 📚 Documentation Files

- **README.md** - Project overview
- **UPGRADE_SUMMARY.md** - Detailed changes
- **MIGRATION_GUIDE.md** - Migration patterns
- **VERIFICATION_CHECKLIST.md** - Complete checklist
- **IMPLEMENTATION_COMPLETE.md** - Implementation summary
- **QUICK_REFERENCE.md** - This file

## 🔗 Useful Links

- [React Documentation](https://react.dev/)
- [Redux Documentation](https://redux.js.org/)
- [React Hooks](https://react.dev/reference/react)
- [Testing Library](https://testing-library.com/)
- [Webpack](https://webpack.js.org/)

## 💡 Tips

1. Always use functional components
2. Use hooks instead of class lifecycle methods
3. Add error handling to all event handlers
4. Use optional chaining for safe property access
5. Add ARIA labels for accessibility
6. Write tests for all components
7. Keep components small and focused
8. Use meaningful variable names
9. Add JSDoc comments to functions
10. Check console for warnings/errors

---

**Quick Reference Version**: 1.0
**Last Updated**: December 31, 2024
