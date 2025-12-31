import { JSDOM } from 'jsdom';
import chai, { expect } from 'chai';
import { legacy_createStore as createStore } from 'redux';
import reducers from '../src/reducers';

// Setup JSDOM for testing environment
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
  url: 'http://localhost',
  pretendToBeVisual: true
});

global.window = dom.window;
global.document = dom.window.document;
global.navigator = {
  userAgent: 'node.js',
};

// Copy all window properties to global
Object.keys(document.defaultView).forEach((property) => {
  if (typeof global[property] === 'undefined') {
    global[property] = document.defaultView[property];
  }
});

/**
 * Creates a Redux store for testing
 * @param {Object} initialState - Initial state for the store
 * @returns {Object} Redux store
 */
export function createTestStore(initialState = {}) {
  try {
    return createStore(reducers, initialState);
  } catch (error) {
    console.error('Error creating test store:', error);
    throw error;
  }
}

export { expect };
