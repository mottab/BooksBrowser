import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore } from 'redux';
import BookDetail from '../../src/containers/book-detail';
import reducers from '../../src/reducers';

describe('BookDetail', () => {
  const renderWithRedux = (component, initialState = {}) => {
    const store = createStore(reducers, initialState);
    return render(
      <Provider store={store}>
        {component}
      </Provider>
    );
  };

  it('shows a message when no book is selected', () => {
    renderWithRedux(<BookDetail />, { activeBook: null });
    
    expect(screen.getByText(/Select a Book to get started!/i)).toBeInTheDocument();
  });

  it('displays book details when a book is selected', () => {
    const selectedBook = { title: 'Test Book', pages: 250 };
    renderWithRedux(<BookDetail />, { activeBook: selectedBook });
    
    expect(screen.getByText(/Details for:/i)).toBeInTheDocument();
    expect(screen.getByText(/Test Book/i)).toBeInTheDocument();
    expect(screen.getByText(/250/i)).toBeInTheDocument();
  });

  it('has proper ARIA attributes', () => {
    const selectedBook = { title: 'Test Book', pages: 250 };
    renderWithRedux(<BookDetail />, { activeBook: selectedBook });
    
    const region = screen.getByRole('region', { name: /book details/i });
    expect(region).toBeInTheDocument();
  });

  it('has live region for status message', () => {
    renderWithRedux(<BookDetail />, { activeBook: null });
    
    const status = screen.getByRole('status');
    expect(status).toBeInTheDocument();
    expect(status).toHaveAttribute('aria-live', 'polite');
  });
});
