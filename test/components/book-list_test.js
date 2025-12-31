import { expect, createTestStore } from '../test_helper';
import { render, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import BookList from '../../src/containers/book-list';

describe('BookList', () => {
  let store;

  beforeEach(() => {
    try {
      store = createTestStore();
    } catch (error) {
      console.error('Error in test setup:', error);
      throw error;
    }
  });

  it('renders without crashing', () => {
    try {
      const { container } = render(
        <Provider store={store}>
          <BookList />
        </Provider>
      );
      expect(container).to.exist;
    } catch (error) {
      console.error('Error rendering BookList:', error);
      throw error;
    }
  });

  it('renders list of books', () => {
    try {
      const { container } = render(
        <Provider store={store}>
          <BookList />
        </Provider>
      );
      const listItems = container.querySelectorAll('.list-group-item');
      expect(listItems.length).to.be.greaterThan(0);
    } catch (error) {
      console.error('Error testing book list rendering:', error);
      throw error;
    }
  });

  it('displays book titles', () => {
    try {
      const { container } = render(
        <Provider store={store}>
          <BookList />
        </Provider>
      );
      expect(container.textContent).to.include('Javascript: The Good Parts');
    } catch (error) {
      console.error('Error testing book titles:', error);
      throw error;
    }
  });

  it('handles book selection on click', () => {
    try {
      const { container } = render(
        <Provider store={store}>
          <BookList />
        </Provider>
      );
      const firstBook = container.querySelector('.list-group-item');
      expect(firstBook).to.exist;
      
      // Click should not throw error
      fireEvent.click(firstBook);
      
      // Verify state was updated
      const state = store.getState();
      expect(state.activeBook).to.exist;
    } catch (error) {
      console.error('Error testing book selection:', error);
      throw error;
    }
  });

  it('handles keyboard navigation', () => {
    try {
      const { container } = render(
        <Provider store={store}>
          <BookList />
        </Provider>
      );
      const firstBook = container.querySelector('.list-group-item');
      expect(firstBook).to.exist;
      
      // Enter key should select book
      fireEvent.keyPress(firstBook, { key: 'Enter', code: 'Enter' });
      
      const state = store.getState();
      expect(state.activeBook).to.exist;
    } catch (error) {
      console.error('Error testing keyboard navigation:', error);
      throw error;
    }
  });
});
