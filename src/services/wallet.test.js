import { beforeEach, describe, expect, it, vi } from 'vitest';

const store = vi.hoisted(() => ({ data: undefined }));

vi.mock('../firebase/firebaseConfig', () => ({ db: {} }));
vi.mock('firebase/firestore', () => ({
  doc: () => 'ref',
  runTransaction: (_db, run) =>
    run({
      get: async () => ({ exists: () => store.data !== undefined, data: () => store.data }),
      set: (_ref, patch) => { store.data = { ...store.data, ...patch }; },
      update: (_ref, patch) => { store.data = { ...store.data, ...patch }; },
    }),
}));

import { changeWallet, loadWallet } from './wallet';

const user = { uid: 'u1', displayName: 'Player', email: 'player@example.com' };

describe('wallet service', () => {
  beforeEach(() => { store.data = undefined; });

  it('gives a new player 100 coins', async () => {
    expect(await loadWallet(user)).toEqual({ coins: 100, balance: 1000 });
    expect(store.data).toMatchObject({ name: 'Player', coins: 100, balance: 1000 });
  });

  it('keeps a returning player\'s coins when they log in again', async () => {
    store.data = { coins: 3932, balance: 0 };
    expect(await loadWallet(user)).toEqual({ coins: 3932, balance: 0 });
    expect(store.data).toEqual({ coins: 3932, balance: 0 });
  });

  it('applies changes to the saved balance and never goes below zero', async () => {
    store.data = { coins: 120, balance: 0.1 };
    expect(await changeWallet('u1', { coins: -100, balance: 0.2 })).toEqual({ coins: 20, balance: 0.3 });
    await expect(changeWallet('u1', { coins: -100 })).rejects.toThrow('insufficient-funds');
    expect(store.data.coins).toBe(20);
  });
});
