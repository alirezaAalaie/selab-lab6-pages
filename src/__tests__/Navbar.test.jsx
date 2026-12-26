import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Navbar from '../components/Navbar.jsx';

describe('Navbar', () => {
  it('renders all three navigation links', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'خانه' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'معماری پایپ‌لاین' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'درباره' })).toBeInTheDocument();
  });

  it('marks the active route link with the active class', () => {
    render(
      <MemoryRouter initialEntries={['/pipeline']}>
        <Navbar />
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'معماری پایپ‌لاین' })).toHaveClass('active');
    expect(screen.getByRole('link', { name: 'خانه' })).not.toHaveClass('active');
    expect(screen.getByRole('link', { name: 'درباره' })).not.toHaveClass('active');
  });
});
