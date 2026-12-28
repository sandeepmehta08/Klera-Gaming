import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Footer from './Footer';

const renderFooter = () => render(<Footer />, { wrapper: MemoryRouter });

describe('Footer', () => {
  it('renders the current year in the copyright notice', () => {
    renderFooter();
    expect(
      screen.getByText(new RegExp(`${new Date().getFullYear()} Klera`))
    ).toBeInTheDocument();
  });

  it('renders the feedback, contact and GitHub links', () => {
    renderFooter();
    for (const name of ['Feedback', 'Contact', 'GitHub']) {
      expect(screen.getByRole('link', { name })).toHaveAttribute('href');
    }
  });
});
