import { useSelector } from 'react-redux';

/**
 * BookDetail component displays details of the selected book
 * @returns {JSX.Element} Details of the currently selected book
 */
const BookDetail = () => {
  const book = useSelector(state => state.activeBook);

  if (!book) {
    return (
      <div role="status" aria-live="polite">
        Select a Book to get started!
      </div>
    );
  }

  return (
    <div role="region" aria-label="Book details">
      <h3>Details for:</h3>
      <div>
        <strong>Title:</strong> {book.title}
      </div>
      <div>
        <strong>Pages:</strong> {book.pages}
      </div>
    </div>
  );
};

export default BookDetail;
