import { handleAsyncError } from './errorHandler';

/**
 * Wraps an async function with error handling
 * @param {Function} asyncFn - The async function to wrap
 * @param {string} context - Context for error logging
 * @returns {Function} Wrapped async function
 */
export const asyncErrorWrapper = (asyncFn, context = 'Async Function') => {
  return async (...args) => {
    try {
      return await asyncFn(...args);
    } catch (error) {
      handleAsyncError(error, context);
      throw error; // Re-throw to allow caller to handle if needed
    }
  };
};

/**
 * Wraps a promise with error handling
 * @param {Promise} promise - The promise to wrap
 * @param {string} context - Context for error logging
 * @returns {Promise} Wrapped promise
 */
export const wrapPromise = (promise, context = 'Promise') => {
  return promise.catch((error) => {
    handleAsyncError(error, context);
    throw error;
  });
};
