import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import { useCountUp } from './useCountUp';

describe('useCountUp', () => {
  let frames;
  beforeEach(() => {
    frames = [];
    vi.stubGlobal('requestAnimationFrame', (cb) => frames.push(cb));
    vi.stubGlobal('cancelAnimationFrame', () => {});
    vi.spyOn(performance, 'now').mockReturnValue(1000);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  const frame = (time) => act(() => frames.shift()(time));

  it('shows the real value straight away on first load', () => {
    const { result, rerender } = renderHook(({ v, ready }) => useCountUp(v, ready), {
      initialProps: { v: 0, ready: false },
    });
    rerender({ v: 3882, ready: true });
    expect(result.current).toBe(3882);
  });

  it('never goes past either end while counting', () => {
    const { result, rerender } = renderHook(({ v }) => useCountUp(v), {
      initialProps: { v: 0 },
    });
    rerender({ v: 80.8 });
    frame(900); // earlier than the start time: this used to show a negative number
    expect(result.current).toBe(0);
    frame(1700);
    expect(result.current).toBe(80.8);
  });
});
