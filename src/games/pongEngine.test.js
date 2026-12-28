import { describe, expect, it } from 'vitest';
import { MAX_SCORE, STEP_MS, TABLE, advancePong, createPong, placePaddle, pongWinner, stepPong } from './pongEngine';

const runFor = (hz, seconds) => {
  const game = createPong();
  let spare = 0;
  for (let i = 0; i < hz * seconds; i += 1) spare = advancePong(game, spare + 1000 / hz);
  return game.ball.x;
};

describe('pong engine', () => {
  it('runs at the same speed on 60 Hz and 144 Hz screens', () => {
    expect(Math.abs(runFor(60, 0.5) - runFor(144, 0.5))).toBeLessThanOrEqual(5);
  });

  it('does not jump ahead after a long pause', () => {
    const game = createPong();
    advancePong(game, 60000);
    expect(game.ball.x).toBeLessThanOrEqual(TABLE.width / 2 + 25);
  });

  it('bounces off a paddle once', () => {
    const game = createPong();
    Object.assign(game.ball, { x: 42, y: 200, dx: -5, dy: 0 });
    stepPong(game);
    stepPong(game);
    expect(game.ball.dx).toBe(5);
    expect(game.scores).toEqual({ left: 0, right: 0 });
  });

  it('scores a miss and declares a winner', () => {
    const game = createPong();
    game.scores.right = MAX_SCORE - 1;
    Object.assign(game.ball, { x: 12, y: 380, dx: -5, dy: 0 });
    advancePong(game, STEP_MS);
    expect(pongWinner(game)).toBe('Red');
  });

  it('keeps a dragged paddle on the table', () => {
    const { left } = createPong();
    placePaddle(left, -50);
    expect(left.y).toBe(0);
    placePaddle(left, 999);
    expect(left.y).toBe(300);
  });
});
