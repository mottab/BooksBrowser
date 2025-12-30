import ActiveBookReducer from '../../src/reducers/reducer_active_book';

describe('ActiveBookReducer', () => {
  it('returns null as initial state', () => {
    expect(ActiveBookReducer(undefined, {})).toBeNull();
  });

  it('handles BOOK_SELECTED action', () => {
    const book = { title: 'Test Book', pages: 100 };
    const action = {
      type: 'BOOK_SELECTED',
      payload: book
    };
    
    expect(ActiveBookReducer(null, action)).toEqual(book);
  });

  it('returns current state for unknown action', () => {
    const currentState = { title: 'Current Book', pages: 200 };
    const action = { type: 'UNKNOWN_ACTION' };
    
    expect(ActiveBookReducer(currentState, action)).toEqual(currentState);
  });
});
