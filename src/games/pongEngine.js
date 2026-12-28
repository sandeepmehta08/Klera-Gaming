export const TABLE = { width: 800, height: 400 };
export const PADDLE = { width: 10, height: 100, speed: 7 };
export const MAX_SCORE = 5;
export const STEP_MS = 1000 / 60;

const START_SPEED = 5;
const SPEED_UP = 0.25;
const MAX_STEPS = 5;

export const createPong = () => ({
  speed: START_SPEED,
  ball: {
    x: TABLE.width / 2,
    y: TABLE.height / 2,
    dx: START_SPEED,
    dy: START_SPEED,
    radius: 10,
  },
  left: { x: 20, y: (TABLE.height - PADDLE.height) / 2, dy: 0 },
  right: { x: TABLE.width - 30, y: (TABLE.height - PADDLE.height) / 2, dy: 0 },
  scores: { left: 0, right: 0 },
});

const clampPaddle = (y) => Math.min(Math.max(y, 0), TABLE.height - PADDLE.height);

/** Centres a paddle on a finger or mouse position. */
export const placePaddle = (paddle, y) => {
  paddle.y = clampPaddle(y - PADDLE.height / 2);
};

const resetBall = (state) => {
  const side = () => (Math.random() > 0.5 ? 1 : -1);
  Object.assign(state.ball, {
    x: TABLE.width / 2,
    y: TABLE.height / 2,
    dx: state.speed * side(),
    dy: state.speed * side(),
  });
};

/** Moves the game on by one fixed step. */
export const stepPong = (state) => {
  const { ball, left, right, scores } = state;
  left.y = clampPaddle(left.y + left.dy);
  right.y = clampPaddle(right.y + right.dy);
  ball.x += ball.dx;
  ball.y += ball.dy;

  if (ball.y < ball.radius) ball.dy = Math.abs(ball.dy);
  if (ball.y > TABLE.height - ball.radius) ball.dy = -Math.abs(ball.dy);

  const level = (paddle) => ball.y > paddle.y && ball.y < paddle.y + PADDLE.height;
  if (ball.dx < 0 && ball.x - ball.radius < left.x + PADDLE.width && level(left)) {
    ball.dx = -ball.dx;
    state.speed += SPEED_UP;
  } else if (ball.dx > 0 && ball.x + ball.radius > right.x && level(right)) {
    ball.dx = -ball.dx;
    state.speed += SPEED_UP;
  }

  if (ball.x < ball.radius) {
    scores.right += 1;
    resetBall(state);
  } else if (ball.x > TABLE.width - ball.radius) {
    scores.left += 1;
    resetBall(state);
  }
};

export const pongWinner = ({ scores }) => {
  if (scores.left >= MAX_SCORE) return "Yellow";
  if (scores.right >= MAX_SCORE) return "Red";
  return "";
};

/**
 * Runs as many fixed steps as the time that passed calls for, so the game is
 * the same speed on every screen. Returns the time left over for next frame.
 */
export const advancePong = (state, elapsedMs) => {
  let left = Math.min(elapsedMs, STEP_MS * MAX_STEPS);
  while (left >= STEP_MS && !pongWinner(state)) {
    stepPong(state);
    left -= STEP_MS;
  }
  return left;
};
