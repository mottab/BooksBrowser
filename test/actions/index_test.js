import { expect } from '../test_helper';
import { selectBook, BOOK_SELECTED } from '../../src/actions/index';

describe('Actions', () => {
  describe('selectBook', () => {
    it('creates an action to select a book', () => {
      try {
        const book = { title: 'Test Book', pages: 100 };
        const expectedAction = {
          type: BOOK_SELECTED,
          payload: book
        };
        const action = selectBook(book);
        expect(action).to.deep.equal(expectedAction);
      } catch (error) {
        console.error('Error testing selectBook action:', error);
        throw error;
      }
    });

    it('handles null book gracefully', () => {
      try {
        const action = selectBook(null);
        expect(action.type).to.equal(BOOK_SELECTED);
        expect(action.payload).to.be.null;
      } catch (error) {
        console.error('Error testing selectBook with null:', error);
        throw error;
      }
    });

    it('handles undefined book gracefully', () => {
      try {
        const action = selectBook(undefined);
        expect(action.type).to.equal(BOOK_SELECTED);
        expect(action.payload).to.be.null;
      } catch (error) {
        console.error('Error testing selectBook with undefined:', error);
        throw error;
      }
    });
  });
});
