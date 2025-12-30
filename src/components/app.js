import BookList from '../containers/book-list';
import BookDetail from '../containers/book-detail';

/**
 * Main App component that displays the book browser interface
 * @returns {JSX.Element} The main application layout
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
