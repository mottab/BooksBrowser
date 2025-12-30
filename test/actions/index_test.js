import { selectBook } from '../../src/actions/index';

describe('Actions', () => {
  describe('selectBook', () => {
    it('creates an action to select a book', () => {
      const book = { title: 'Test Book', pages: 100 };
      const expectedAction = {
        type: 'BOOK_SELECTED',
        payload: book
      };
      
      expect(selectBook(book)).toEqual(expectedAction);
    });
  });
});
