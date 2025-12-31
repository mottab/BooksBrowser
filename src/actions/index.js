/**
 * Action types
 */
export const BOOK_SELECTED = 'BOOK_SELECTED';

/**
 * Action creator for selecting a book
 * @param {Object} book - The book object to select
 * @returns {Object} Redux action
 */
export function selectBook(book) {
  // Validate book object
  if (!book) {
    console.error('selectBook called with invalid book:', book);
    return {
      type: BOOK_SELECTED,
      payload: null
    };
  }

  return {
    type: BOOK_SELECTED,
    payload: book
  };
}
