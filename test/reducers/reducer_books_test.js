import BooksReducer from '../../src/reducers/reducer_books';

describe('BooksReducer', () => {
  it('returns initial list of books', () => {
    const books = BooksReducer();
    
    expect(books).toHaveLength(4);
    expect(books[0]).toEqual({ title: 'Javascript: The Good Parts', pages: 101 });
    expect(books[1]).toEqual({ title: 'Harry Potter', pages: 122 });
    expect(books[2]).toEqual({ title: 'The Dark Tower', pages: 500 });
    expect(books[3]).toEqual({ title: 'Eloquent ruby', pages: 1200 });
  });
});
