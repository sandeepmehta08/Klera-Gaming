import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthContext } from '../hooks/useAuth';
import PlayDialog from './PlayDialog';

const game = { slug: 'tekken', name: 'Tekken', cost: 150, art: '/art/fighter.png' };
const onClose = vi.fn();

const renderDialog = (auth) =>
  render(
    <AuthContext.Provider
      value={{ user: { uid: 'u1' }, isLoggedIn: true, coins: 340, walletStatus: 'ready', updateWallet: vi.fn(), ...auth }}
    >
      <MemoryRouter>
        <PlayDialog game={game} onClose={onClose} />
        <Routes>
          <Route path="/" element={null} />
          <Route path="/games/tekken" element={<p>Tekken page</p>} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );

describe('PlayDialog', () => {
  beforeEach(() => onClose.mockClear());

  it('shows the coins left, charges the cost and opens the game', async () => {
    const updateWallet = vi.fn().mockResolvedValue();
    renderDialog({ updateWallet });
    expect(screen.getByText('190 coins')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Insert 150 coins' }));
    expect(await screen.findByText('Tekken page')).toBeInTheDocument();
    expect(updateWallet).toHaveBeenCalledWith({ coins: -150 });
  });

  it('offers the store instead of a charge when coins are short', () => {
    renderDialog({ coins: 100 });
    expect(screen.getByText('50 coins')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Get more coins' })).toHaveAttribute('href', '/store');
    expect(screen.queryByRole('button', { name: /Insert/ })).toBeNull();
  });

  it('asks logged-out players to log in', () => {
    renderDialog({ isLoggedIn: false, coins: 0, walletStatus: 'idle' });
    expect(screen.getByRole('link', { name: 'Log in to play' })).toHaveAttribute('href', '/login');
  });

  it('stays open and explains when the charge fails', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    renderDialog({ updateWallet: vi.fn().mockRejectedValue(new Error('offline')) });
    fireEvent.click(screen.getByRole('button', { name: 'Insert 150 coins' }));
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('nothing was charged'));
    expect(onClose).not.toHaveBeenCalled();
  });

  it('closes on Escape', () => {
    renderDialog();
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });
});
