import { describe, expect, it } from 'vitest';
import { quoteWalletAction } from './walletQuote';

const wallet = { coins: 340, balance: 1200 };

describe('quoteWalletAction', () => {
  it('buys coins one for one from wallet cash', () => {
    const quote = quoteWalletAction('buy', '100', wallet);
    expect(quote).toMatchObject({
      error: '',
      change: { coins: 100, balance: -100 },
      after: { coins: 440, balance: 1100 },
    });
  });

  it('sells coins at 80% of their value', () => {
    expect(quoteWalletAction('sell', '101', wallet).change).toEqual({
      coins: -101,
      balance: 80.8,
    });
  });

  it('blocks spending more than the wallet holds', () => {
    expect(quoteWalletAction('buy', '1201', wallet).error).toMatch(/Not enough/);
    const sell = quoteWalletAction('sell', '341', wallet);
    expect(sell.error).toMatch(/only have 340 coins/);
    expect(sell.after).toEqual(wallet);
  });

  it('needs a UPI ID before a withdrawal', () => {
    expect(quoteWalletAction('withdraw', '100', wallet).error).toMatch(/UPI/);
    expect(quoteWalletAction('withdraw', '100', wallet, 'name@bank').error).toBe('');
  });

  it.each(['', '0', '-5', '1.5', 'abc'])('rejects the amount "%s"', (amount) => {
    const quote = quoteWalletAction('add', amount, wallet);
    expect(quote.error).not.toBe('');
    expect(quote.change.balance).toBe(0);
  });
});
