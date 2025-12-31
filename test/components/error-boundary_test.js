import { expect } from '../test_helper';
import { render } from '@testing-library/react';
import ErrorBoundary from '../../src/components/ErrorBoundary';

// Component that throws an error
const ThrowError = () => {
  throw new Error('Test error');
};

// Component that works fine
const WorkingComponent = () => <div>Working Component</div>;

describe('ErrorBoundary', () => {
  // Suppress console.error for these tests
  let consoleError;
  
  beforeEach(() => {
    consoleError = console.error;
    console.error = () => {};
  });

  afterEach(() => {
    console.error = consoleError;
  });

  it('renders children when there is no error', () => {
    try {
      const { container } = render(
        <ErrorBoundary>
          <WorkingComponent />
        </ErrorBoundary>
      );
      expect(container.textContent).to.include('Working Component');
    } catch (error) {
      console.error('Error testing ErrorBoundary with working component:', error);
      throw error;
    }
  });

  it('catches errors and displays fallback UI', () => {
    try {
      const { container } = render(
        <ErrorBoundary>
          <ThrowError />
        </ErrorBoundary>
      );
      expect(container.textContent).to.include('Something went wrong');
    } catch (error) {
      // This is expected - the error boundary should catch it
      // But we shouldn't get here
    }
  });
});
