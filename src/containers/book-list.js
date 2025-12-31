import { useSelector, useDispatch } from 'react-redux';
import { selectBook } from '../actions/index';

/**
 * BookList component - displays a list of books
 * Uses Redux hooks (useSelector, useDispatch) instead of connect HOC
 */
const BookList = () => {
  // Get books from Redux store
  const books = useSelector((state) => state.books || []);
  const dispatch = useDispatch();

  /**
   * Handles book selection
   * @param {Object} book - The selected book object
   */
  const handleSelectBook = (book) => {
    try {
      dispatch(selectBook(book));
    } catch (error) {
      console.error('Error selecting book:', error);
    }
  };

  /**
   * Renders the list of books
   * @returns {Array} Array of list item elements
   */
  const renderList = () => {
    if (!Array.isArray(books) || books.length === 0) {
      return <li className="list-group-item">No books available</li>;
    }

    return books.map((book) => {
      if (!book || !book.title) {
        return null;
      }

      return (
        <li
          key={book.title}
          onClick={() => handleSelectBook(book)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              handleSelectBook(book);
            }
          }}
          className="list-group-item"
          role="button"
          tabIndex={0}
          aria-label={`Select book: ${book.title}`}
        >
          {book.title}
        </li>
      );
    });
  };

  return (
    <ul className="list-group col-md-4" role="list" aria-label="Book list">
      {renderList()}
    </ul>
  );
};

export default BookList;
