import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore, applyMiddleware } from 'redux';

import App from './components/app';
import reducers from './reducers';
import ErrorBoundary from './components/ErrorBoundary';

// Create Redux store with middleware
const createStoreWithMiddleware = applyMiddleware()(createStore);
const store = createStoreWithMiddleware(reducers);

// Get the root container
const container = document.querySelector('.container');

if (!container) {
  throw new Error('Failed to find the root element');
}

// Create root and render app using React 18 API
const root = createRoot(container);

root.render(
  <ErrorBoundary>
    <Provider store={store}>
      <App />
    </Provider>
  </ErrorBoundary>
);
