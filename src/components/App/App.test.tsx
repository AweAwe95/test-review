import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './index';

test('renders learn react link', () => {
// REVIEW [BUG]: This test will crash - App uses useSelector() which requires a Redux <Provider>.
// Must wrap <App /> with <Provider store={store}> for the test to work.
// REVIEW [STYLE]: Test description says "renders learn react link" but actually tests for
// "All right reserved". Description should match what is being tested.
  render(<App />);
  const linkElement = screen.getByText(/All right reserved/i);
  expect(linkElement).toBeInTheDocument();
});
