import { useSelector, useDispatch } from 'react-redux';
import { selectBook } from '../actions/index';

/**
 * BookList component displays a list of available books
 * @returns {JSX.Element} A list of books that can be selected
 */
const BookList = () => {
  const books = useSelector(state => state.books);
  const dispatch = useDispatch();

  /**
   * Renders the list of books
   * @returns {JSX.Element[]} Array of list items for each book
   */
  const renderList = () => {
    return books.map((book) => {
      return (
        <li
          key={book.title}
          onClick={() => dispatch(selectBook(book))}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              dispatch(selectBook(book));
            }
          }}
          className="list-group-item"
          role="button"
          tabIndex={0}
          aria-label={`Select ${book.title}`}
        >
          {book.title}
        </li>
      );
    });
  };

  return (
    <ul className="list-group col-md-4" role="list">
      {renderList()}
    </ul>
  );
};

export default BookList;
