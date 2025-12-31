import { expect } from '../test_helper';
import booksReducer from '../../src/reducers/reducer_books';

describe('BooksReducer', () => {
  it('returns initial state when state is null', () => {
    try {
      const state = booksReducer(null, {});
      expect(state).to.be.an('array');
      expect(state.length).to.be.greaterThan(0);
    } catch (error) {
      console.error('Error testing initial state:', error);
      throw error;
    }
  });

  it('returns current state when state is defined', () => {
    try {
      const currentState = [{ title: 'Test', pages: 100 }];
      const state = booksReducer(currentState, {});
      expect(state).to.deep.equal(currentState);
    } catch (error) {
      console.error('Error testing current state:', error);
      throw error;
    }
  });

  it('initial books have required properties', () => {
    try {
      const state = booksReducer(null, {});
      state.forEach(book => {
        expect(book).to.have.property('title');
        expect(book).to.have.property('pages');
        expect(book.title).to.be.a('string');
        expect(book.pages).to.be.a('number');
      });
    } catch (error) {
      console.error('Error testing book properties:', error);
      throw error;
    }
  });
});
