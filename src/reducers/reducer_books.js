/**
 * Reducer for managing the books list
 * Returns a static list of books (in a real app, this would handle actions)
 * @param {Array} state - Current state (default: initial books array)
 * @returns {Array} Books array
 */
export default function booksReducer(state = null) {
  // Return initial state if not set
  if (state === null) {
    return [
      { title: 'Javascript: The Good Parts', pages: 101 },
      { title: 'Harry Potter', pages: 122 },
      { title: 'The Dark Tower', pages: 500 },
      { title: 'Eloquent Ruby', pages: 1200 }
    ];
  }
  
  return state;
}
