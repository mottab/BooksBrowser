import { expect } from '../test_helper';
import activeBookReducer from '../../src/reducers/reducer_active_book';
import { BOOK_SELECTED } from '../../src/actions/index';

describe('ActiveBookReducer', () => {
  it('returns null as initial state', () => {
    try {
      const state = activeBookReducer(undefined, {});
      expect(state).to.be.null;
    } catch (error) {
      console.error('Error testing initial state:', error);
      throw error;
    }
  });

  it('handles BOOK_SELECTED action', () => {
    try {
      const book = { title: 'Test Book', pages: 100 };
      const action = { type: BOOK_SELECTED, payload: book };
      const state = activeBookReducer(null, action);
      expect(state).to.deep.equal(book);
    } catch (error) {
      console.error('Error testing BOOK_SELECTED:', error);
      throw error;
    }
  });

  it('handles BOOK_SELECTED with null payload', () => {
    try {
      const action = { type: BOOK_SELECTED, payload: null };
      const state = activeBookReducer(null, action);
      expect(state).to.be.null;
    } catch (error) {
      console.error('Error testing BOOK_SELECTED with null:', error);
      throw error;
    }
  });

  it('returns current state for unknown action', () => {
    try {
      const currentState = { title: 'Current Book', pages: 200 };
      const action = { type: 'UNKNOWN_ACTION' };
      const state = activeBookReducer(currentState, action);
      expect(state).to.deep.equal(currentState);
    } catch (error) {
      console.error('Error testing unknown action:', error);
      throw error;
    }
  });

  it('handles invalid action gracefully', () => {
    try {
      const currentState = { title: 'Current Book', pages: 200 };
      const state = activeBookReducer(currentState, null);
      expect(state).to.deep.equal(currentState);
    } catch (error) {
      console.error('Error testing invalid action:', error);
      throw error;
    }
  });
});
