import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../hooks/useAuth';
import WalletPage from './Walletpage';

const renderStore = (auth) =>
  render(
    <AuthContext.Provider
      value={{ isLoggedIn: true, authLoading: false, coins: 340, balance: 1200, walletStatus: 'ready', updateWallet: vi.fn(), ...auth }}
    >
      <WalletPage />
    </AuthContext.Provider>,
    { wrapper: MemoryRouter }
  );

describe('WalletPage', () => {
  it('previews and saves a coin purchase', async () => {
    const updateWallet = vi.fn().mockResolvedValue();
    renderStore({ updateWallet });
    fireEvent.click(screen.getByRole('button', { name: '250' }));
    expect(screen.getByText('590')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Buy 250 coins' }));
    expect(await screen.findByText('Done. 250 coins added.')).toBeInTheDocument();
    expect(updateWallet).toHaveBeenCalledWith({ coins: 250, balance: -250 });
  });

  it('blocks a sale larger than the wallet and says why', () => {
    renderStore();
    fireEvent.click(screen.getByRole('button', { name: 'Sell coins' }));
    fireEvent.click(screen.getByRole('button', { name: '500' }));
    expect(screen.getByRole('button', { name: 'Sell 500 coins' })).toBeDisabled();
    expect(screen.getByRole('status')).toHaveTextContent('You only have 340 coins.');
  });

  it('sends logged-out visitors to log in', () => {
    renderStore({ isLoggedIn: false, walletStatus: 'idle' });
    expect(screen.getByRole('link', { name: 'Log in to use the store' })).toHaveAttribute('href', '/login');
  });
});
