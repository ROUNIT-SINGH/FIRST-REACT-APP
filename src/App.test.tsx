import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders feature sections', () => {
  render(<App />);
  expect(screen.getByText(/InputField Demo/i)).toBeInTheDocument();
  expect(screen.getByText(/DataTable Demo/i)).toBeInTheDocument();
});
