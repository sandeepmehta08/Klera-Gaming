import { describe, expect, it } from 'vitest';
import { formatNumber, formatRupees } from './format';

describe('format', () => {
  it('groups numbers the Indian way', () => {
    expect(formatNumber(123456)).toBe('1,23,456');
  });

  it('shows paise only when there are some, always with two digits', () => {
    expect(formatRupees(500)).toBe('₹500');
    expect(formatRupees(98765.5)).toBe('₹98,765.50');
    expect(formatRupees(0.1 + 0.2)).toBe('₹0.30');
  });
});
