import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Link, MemoryRouter, Route, Routes } from 'react-router-dom';
import ScrollManager from '../components/ScrollManager';
import { AuthContext } from '../hooks/useAuth';
import { clearPassOutside, finishPlay, grantPass } from '../services/playPass';
import GameGate from './GameGate';

const renderAt = (path, auth) =>
  render(
    <AuthContext.Provider
      value={{ user: { uid: 'u1' }, isLoggedIn: true, authLoading: false, coins: 500, walletStatus: 'ready', updateWallet: vi.fn().mockResolvedValue(), ...auth }}
    >
      <MemoryRouter initialEntries={[path]}>
        <ScrollManager />
        <Link to="/">Go home</Link>
        <Routes>
          <Route path="/" element={<Link to="/games/tekken">Back to Tekken</Link>} />
          <Route path="/games/tekken" element={<GameGate slug="tekken"><p>Game running</p></GameGate>} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );

describe('GameGate', () => {
  beforeEach(() => {
    window.scrollTo = vi.fn();
    clearPassOutside('/');
  });

  it('keeps logged-out visitors out of a game opened by its address', () => {
    renderAt('/games/tekken', { user: null, isLoggedIn: false, walletStatus: 'idle' });
    expect(screen.queryByText('Game running')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Play for 150 coins' }));
    expect(screen.getByRole('link', { name: 'Log in to play' })).toBeInTheDocument();
  });

  it('opens after paying, and asks again once the player has left', async () => {
    const updateWallet = vi.fn().mockResolvedValue();
    renderAt('/games/tekken', { updateWallet });
    expect(screen.queryByText('Game running')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Play for 150 coins' }));
    fireEvent.click(screen.getByRole('button', { name: 'Insert 150 coins' }));
    expect(await screen.findByText('Game running')).toBeInTheDocument();
    expect(updateWallet).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByText('Go home'));
    fireEvent.click(screen.getByText('Back to Tekken'));
    expect(screen.queryByText('Game running')).toBeNull();
  });

  it("does not accept another player's pass or a pass for another game", () => {
    act(() => grantPass('tekken', 'someone-else'));
    act(() => grantPass('pong', 'u1'));
    renderAt('/games/tekken');
    expect(screen.queryByText('Game running')).toBeNull();
  });

  it('keeps a pass through a refresh until the play is finished', () => {
    grantPass('tekken', 'u1');
    expect(JSON.parse(sessionStorage.getItem('klera-play-passes')).tekken.uid).toBe('u1');
    finishPlay('tekken');
    expect(JSON.parse(sessionStorage.getItem('klera-play-passes')).tekken).toBeUndefined();
    renderAt('/games/tekken');
    expect(screen.getByText('Game running')).toBeInTheDocument();
  });
});
