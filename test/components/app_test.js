import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore } from 'redux';
import App from '../../src/components/app';
import reducers from '../../src/reducers';

describe('App', () => {
  const renderWithRedux = (component, initialState = {}) => {
    const store = createStore(reducers, initialState);
    return render(
      <Provider store={store}>
        {component}
      </Provider>
    );
  };

  it('renders the app component', () => {
    renderWithRedux(<App />);
    expect(screen.getByText(/Select a Book to get started!/i)).toBeInTheDocument();
  });

  it('renders book list', () => {
    renderWithRedux(<App />);
    expect(screen.getByText(/Javascript: The Good Parts/i)).toBeInTheDocument();
    expect(screen.getByText(/Harry Potter/i)).toBeInTheDocument();
  });
});
