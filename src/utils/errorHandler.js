/**
 * Centralized error handling utilities
 */

/**
 * Logs error to console with context
 * @param {Error} error - The error object
 * @param {string} context - Context where the error occurred
 */
export const logError = (error, context = 'Unknown') => {
  console.error(`Error in ${context}:`, error);
};

/**
 * Handles async errors with logging
 * @param {Error} error - The error object
 * @param {string} context - Context where the error occurred
 */
export const handleAsyncError = (error, context = 'Async Operation') => {
  logError(error, context);
  // In a real app, you might want to send this to an error tracking service
  // like Sentry, LogRocket, etc.
};

/**
 * Safe data access with default value
 * @param {Function} accessor - Function that accesses the data
 * @param {*} defaultValue - Default value if access fails
 * @returns {*} The accessed value or default value
 */
export const safeAccess = (accessor, defaultValue = null) => {
  try {
    const result = accessor();
    return result !== undefined && result !== null ? result : defaultValue;
  } catch (error) {
    logError(error, 'Safe Access');
    return defaultValue;
  }
};
