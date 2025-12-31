import BookList from '../containers/book-list';
import BookDetail from '../containers/book-detail';

/**
 * Main App component
 * Displays the book list and book detail components
 */
const App = () => {
  return (
    <div>
      <BookList />
      <BookDetail />
    </div>
  );
};

export default App;
