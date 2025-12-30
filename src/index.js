import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore, applyMiddleware } from 'redux';

import App from './components/app';
import reducers from './reducers';

const createStoreWithMiddleware = applyMiddleware()(createStore);

const container = document.querySelector('.container');
const root = createRoot(container);

root.render(
  <Provider store={createStoreWithMiddleware(reducers)}>
    <App />
  </Provider>
);
