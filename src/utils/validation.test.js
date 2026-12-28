import { describe, expect, it } from 'vitest';
import { validateEmail, validatePassword, validatePositiveAmount } from './validation';

describe('validateEmail', () => {
  it('rejects empty email', () => {
    expect(validateEmail('')).toMatch(/required/i);
  });

  it('rejects malformed email', () => {
    expect(validateEmail('not-an-email')).toMatch(/valid/i);
  });

  it('accepts a valid email', () => {
    expect(validateEmail('player@example.com')).toBe('');
  });
});

describe('validatePassword', () => {
  it('rejects short passwords', () => {
    expect(validatePassword('123')).toMatch(/6 characters/i);
  });

  it('accepts a password of sufficient length', () => {
    expect(validatePassword('securepass')).toBe('');
  });
});

describe('validatePositiveAmount', () => {
  it('rejects zero or negative amounts', () => {
    expect(validatePositiveAmount('0')).toMatch(/greater than 0/i);
    expect(validatePositiveAmount('-5')).toMatch(/greater than 0/i);
  });

  it('rejects non-numeric input', () => {
    expect(validatePositiveAmount('abc')).toMatch(/valid amount/i);
  });

  it('rejects amounts above the provided max', () => {
    expect(validatePositiveAmount('500', { max: 100 })).toMatch(/exceeds/i);
  });

  it('accepts a valid amount within range', () => {
    expect(validatePositiveAmount('50', { max: 100 })).toBe('');
  });
});
