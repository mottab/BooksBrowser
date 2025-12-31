# BooksBrowser

React+Redux managing books browser state

## Version 2.0.0 - Upgraded to Modern Stack

### Technology Stack

- **React**: 18.2.0 (upgraded from 0.14.3)
- **Redux**: 5.0.1 (upgraded from 3.0.4)
- **React-Redux**: 9.0.4 (upgraded from 4.3.0)
- **Webpack**: 5.89.0 (upgraded from 1.12.9)
- **Babel**: 7.23.7 (upgraded from 6.x)
- **Testing**: @testing-library/react 14.1.2, Mocha 10.2.0, Chai 4.3.10

### Features

- Modern React 18 with hooks (useSelector, useDispatch)
- Functional components throughout
- Error boundary for graceful error handling
- Comprehensive error handling in async operations
- Null/undefined safety checks
- Accessibility improvements (ARIA labels, keyboard navigation)
- Modern testing setup with React Testing Library
- Webpack 5 with hot module replacement

### Installation

```bash
npm install
```

### Running the Application

Development mode:
```bash
npm start
```

The application will be available at `http://localhost:8080`

Production build:
```bash
npm run build
```

### Testing

Run all tests:
```bash
npm test
```

Run tests in watch mode:
```bash
npm run test:watch
```

### Project Structure

```
/repo
├── src/
│   ├── actions/          # Redux action creators
│   ├── components/       # React components
│   │   ├── app.js
│   │   └── ErrorBoundary.js
│   ├── containers/       # Connected components
│   │   ├── book-list.js
│   │   └── book-detail.js
│   ├── reducers/         # Redux reducers
│   │   ├── index.js
│   │   ├── reducer_books.js
│   │   └── reducer_active_book.js
│   ├── utils/            # Utility functions
│   │   ├── errorHandler.js
│   │   └── asyncErrorWrapper.js
│   └── index.js          # Application entry point
├── test/                 # Test files
│   ├── components/
│   ├── actions/
│   ├── reducers/
│   └── test_helper.js
├── style/
│   └── style.css
├── index.html
├── webpack.config.js
├── .babelrc
└── package.json
```

### Migration Notes

This version includes major upgrades:

1. **React 18**: Uses new createRoot API, automatic batching, and concurrent features
2. **Redux 5**: Uses legacy_createStore for compatibility
3. **Hooks Migration**: All class components converted to functional components with hooks
4. **Error Handling**: Added ErrorBoundary component and comprehensive error handling
5. **Accessibility**: Added ARIA labels and keyboard navigation support
6. **Modern Testing**: Migrated from react-addons-test-utils to @testing-library/react

### Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- ES6+ support required
