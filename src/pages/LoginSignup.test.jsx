import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthContext } from '../hooks/useAuth';

const reset = vi.hoisted(() => vi.fn());
vi.mock('../firebase/firebaseConfig', () => ({ auth: {}, googleProvider: {} }));
vi.mock('firebase/auth', () => ({
  sendPasswordResetEmail: reset,
  createUserWithEmailAndPassword: vi.fn(),
  signInWithEmailAndPassword: vi.fn(),
  signInWithPopup: vi.fn(),
}));

import LoginSignup from './LoginSignup';

const renderLogin = (isLoggedIn) =>
  render(
    <AuthContext.Provider value={{ isLoggedIn }}>
      <MemoryRouter initialEntries={[{ pathname: '/login', state: { from: '/games/tekken' } }]}>
        <Routes>
          <Route path="/login" element={<LoginSignup />} />
          <Route path="/games/tekken" element={<p>Tekken page</p>} />
        </Routes>
      </MemoryRouter>
    </AuthContext.Provider>
  );

describe('LoginSignup', () => {
  beforeEach(() => {
    reset.mockReset();
  });

  it('returns players to the game they picked', () => {
    renderLogin(true);
    expect(screen.getByText('Tekken page')).toBeInTheDocument();
  });

  it('asks for an email before sending a reset link', () => {
    renderLogin(false);
    fireEvent.click(screen.getByRole('button', { name: 'Forgot password?' }));
    expect(screen.getByRole('alert')).toHaveTextContent('Type your email above first');
    expect(reset).not.toHaveBeenCalled();
  });

  it('gives the same answer whether or not the email has an account', async () => {
    reset.mockRejectedValue(Object.assign(new Error('no user'), { code: 'auth/user-not-found' }));
    renderLogin(false);
    fireEvent.change(screen.getByLabelText('Email'), { target: { value: 'player@example.com' } });
    fireEvent.click(screen.getByRole('button', { name: 'Forgot password?' }));
    expect(await screen.findByRole('status')).toHaveTextContent('If that email has an account');
  });
});
