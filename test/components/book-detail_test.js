import { expect, createTestStore } from '../test_helper';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import BookDetail from '../../src/containers/book-detail';

describe('BookDetail', () => {
  it('renders without crashing', () => {
    try {
      const store = createTestStore();
      const { container } = render(
        <Provider store={store}>
          <BookDetail />
        </Provider>
      );
      expect(container).to.exist;
    } catch (error) {
      console.error('Error rendering BookDetail:', error);
      throw error;
    }
  });

  it('shows message when no book is selected', () => {
    try {
      const store = createTestStore();
      const { container } = render(
        <Provider store={store}>
          <BookDetail />
        </Provider>
      );
      expect(container.textContent).to.include('Select a book');
    } catch (error) {
      console.error('Error testing no book message:', error);
      throw error;
    }
  });

  it('displays book details when book is selected', () => {
    try {
      const initialState = {
        books: [
          { title: 'Test Book', pages: 100 }
        ],
        activeBook: { title: 'Test Book', pages: 100 }
      };
      const store = createTestStore(initialState);
      
      const { container } = render(
        <Provider store={store}>
          <BookDetail />
        </Provider>
      );
      
      expect(container.textContent).to.include('Test Book');
      expect(container.textContent).to.include('100');
    } catch (error) {
      console.error('Error testing book details display:', error);
      throw error;
    }
  });

  it('handles book with missing properties gracefully', () => {
    try {
      const initialState = {
        books: [],
        activeBook: { title: null, pages: undefined }
      };
      const store = createTestStore(initialState);
      
      const { container } = render(
        <Provider store={store}>
          <BookDetail />
        </Provider>
      );
      
      // Should show fallback values
      expect(container.textContent).to.include('Unknown Title');
      expect(container.textContent).to.include('N/A');
    } catch (error) {
      console.error('Error testing missing properties:', error);
      throw error;
    }
  });
});
