import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the FitTrack home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/plan the week/i);
});
