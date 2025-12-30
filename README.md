# BooksBrowser

React+Redux managing books browser state

## Tech Stack

- **React 18.3.1** - Modern React with hooks and concurrent features
- **Redux 5.0.1** - State management
- **React-Redux 9.1.0** - React bindings for Redux
- **Webpack 5** - Module bundler
- **Babel 7** - JavaScript compiler
- **Jest** - Testing framework
- **React Testing Library** - Component testing utilities

## Features

- Browse a list of books
- Select a book to view its details
- Fully accessible with keyboard navigation and screen reader support
- Modern React patterns with functional components and hooks

## Getting Started

### Prerequisites

- Node.js 18.x or higher (see `.nvmrc`)
- npm or yarn

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm start
```

The application will be available at `http://localhost:8080`

### Build

Create a production build:

```bash
npm run build
```

### Testing

Run tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm test:watch
```

## Project Structure

```
/repo
├── src/
│   ├── actions/          # Redux actions
│   ├── components/       # React components
│   ├── containers/       # Connected components
│   └── reducers/         # Redux reducers
├── test/                 # Test files
├── style/                # CSS files
└── index.html           # HTML template
```

## Migration Notes

This project has been upgraded from React 0.14 to React 18.3.1. Key changes include:

### Component Updates
- All class components converted to functional components with hooks
- `connect()` HOC replaced with `useSelector` and `useDispatch` hooks
- Lifecycle methods replaced with `useEffect` hook

### Build Tools
- Webpack upgraded from 1.x to 5.x
- Babel upgraded from 6.x to 7.x
- babel-preset-es2015 and babel-preset-stage-1 replaced with @babel/preset-env

### Testing
- Mocha/Chai replaced with Jest
- react-addons-test-utils replaced with React Testing Library
- All tests updated to use modern testing patterns

### Entry Point
- `ReactDOM.render` replaced with `createRoot` API (React 18)

### Accessibility
- Added ARIA labels and roles
- Keyboard navigation support
- Screen reader friendly

## Browser Support

- Last 2 versions of modern browsers
- IE 11+ (with polyfills)

## License

ISC
