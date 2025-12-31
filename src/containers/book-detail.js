import { useSelector } from 'react-redux';

/**
 * BookDetail component - displays details of the selected book
 * Uses Redux hooks (useSelector) instead of connect HOC
 */
const BookDetail = () => {
  // Get active book from Redux store with null check
  const book = useSelector((state) => state?.activeBook);

  // Show message if no book is selected
  if (!book) {
    return (
      <div className="col-md-8" role="region" aria-label="Book details">
        <div className="alert alert-info">
          Select a book to get started!
        </div>
      </div>
    );
  }

  // Safely access book properties with fallback values
  const title = book.title || 'Unknown Title';
  const pages = book.pages !== undefined && book.pages !== null ? book.pages : 'N/A';

  return (
    <div className="col-md-8" role="region" aria-label="Book details">
      <h3>Details for:</h3>
      <div>
        <strong>Title:</strong> {title}
      </div>
      <div>
        <strong>Pages:</strong> {pages}
      </div>
    </div>
  );
};

export default BookDetail;
