import { BOOK_SELECTED } from '../actions/index';

/**
 * Reducer for managing the active book state
 * @param {Object|null} state - Current state (default: null)
 * @param {Object} action - Redux action
 * @returns {Object|null} New state
 */
export default function activeBookReducer(state = null, action) {
  // Ensure action is valid
  if (!action || !action.type) {
    return state;
  }

  switch (action.type) {
    case BOOK_SELECTED:
      // Return the selected book, or null if invalid
      return action.payload || null;
    
    default:
      return state;
  }
}
