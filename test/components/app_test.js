import { expect, createTestStore } from '../test_helper';
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import App from '../../src/components/app';

describe('App', () => {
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
          <App />
        </Provider>
      );
      expect(container).to.exist;
    } catch (error) {
      console.error('Error rendering App:', error);
      throw error;
    }
  });

  it('renders BookList component', () => {
    try {
      const { container } = render(
        <Provider store={store}>
          <App />
        </Provider>
      );
      const bookList = container.querySelector('.list-group');
      expect(bookList).to.exist;
    } catch (error) {
      console.error('Error testing BookList:', error);
      throw error;
    }
  });

  it('renders BookDetail component', () => {
    try {
      const { container } = render(
        <Provider store={store}>
          <App />
        </Provider>
      );
      // BookDetail should show the initial message
      expect(container.textContent).to.include('Select a book');
    } catch (error) {
      console.error('Error testing BookDetail:', error);
      throw error;
    }
  });
});
