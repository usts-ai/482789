import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('affiche la marque Togezer', () => {
  render(<App />);
  expect(screen.getAllByText('Togezer').length).toBeGreaterThan(0);
});
