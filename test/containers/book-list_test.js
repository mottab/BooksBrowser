import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { legacy_createStore as createStore } from 'redux';
import BookList from '../../src/containers/book-list';
import reducers from '../../src/reducers';

describe('BookList', () => {
  const renderWithRedux = (component, initialState = {}) => {
    const store = createStore(reducers, initialState);
    return {
      ...render(
        <Provider store={store}>
          {component}
        </Provider>
      ),
      store
    };
  };

  it('renders all books from the state', () => {
    renderWithRedux(<BookList />);
    
    expect(screen.getByText(/Javascript: The Good Parts/i)).toBeInTheDocument();
    expect(screen.getByText(/Harry Potter/i)).toBeInTheDocument();
    expect(screen.getByText(/The Dark Tower/i)).toBeInTheDocument();
    expect(screen.getByText(/Eloquent ruby/i)).toBeInTheDocument();
  });

  it('dispatches selectBook action when a book is clicked', () => {
    const { store } = renderWithRedux(<BookList />);
    
    const bookItem = screen.getByText(/Harry Potter/i);
    fireEvent.click(bookItem);
    
    const state = store.getState();
    expect(state.activeBook).toBeDefined();
    expect(state.activeBook.title).toBe('Harry Potter');
  });

  it('is keyboard accessible', () => {
    const { store } = renderWithRedux(<BookList />);
    
    const bookItem = screen.getByText(/Harry Potter/i);
    
    // Test Enter key
    fireEvent.keyDown(bookItem, { key: 'Enter', code: 'Enter' });
    
    const state = store.getState();
    expect(state.activeBook).toBeDefined();
    expect(state.activeBook.title).toBe('Harry Potter');
  });

  it('has proper ARIA attributes', () => {
    renderWithRedux(<BookList />);
    
    const list = screen.getByRole('list');
    expect(list).toBeInTheDocument();
    
    const bookItem = screen.getByText(/Harry Potter/i);
    expect(bookItem).toHaveAttribute('role', 'button');
    expect(bookItem).toHaveAttribute('tabIndex', '0');
  });
});
