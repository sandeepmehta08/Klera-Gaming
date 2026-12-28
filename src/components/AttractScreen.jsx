import { useEffect, useRef } from "react";

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

/** The self-playing Pong match on the hero cabinet's screen. */
const AttractScreen = () => {
  const ballRef = useRef(null);
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const ball = { x: 64, y: 44, vx: 34, vy: 26 };
    let left = 30;
    let right = 42;
    let last = 0;
    let frame;

    const follow = (paddle, active, dt) => {
      const target = clamp((active ? ball.y : 46) - 10, 0, 72);
      return paddle + clamp(target - paddle, -40 * dt, 40 * dt);
    };

    const step = (now) => {
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      if (ball.y < 1 || ball.y > 92) {
        ball.y = clamp(ball.y, 1, 92);
        ball.vy = -ball.vy;
      }
      if (ball.x < 10) {
        ball.x = 10;
        ball.vx = -ball.vx;
        ball.vy = ball.vy > 0 ? 31 : -23;
      }
      if (ball.x > 85) {
        ball.x = 85;
        ball.vx = -ball.vx;
        ball.vy = ball.vy > 0 ? 24 : -33;
      }
      left = follow(left, ball.vx < 0, dt);
      right = follow(right, ball.vx > 0, dt);
      ballRef.current.style.left = `${ball.x}%`;
      ballRef.current.style.top = `${ball.y}%`;
      leftRef.current.style.top = `${left}%`;
      rightRef.current.style.top = `${right}%`;
      frame = requestAnimationFrame(step);
    };

    const sync = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!motion.matches) frame = requestAnimationFrame(step);
    };

    motion.addEventListener("change", sync);
    sync();
    return () => {
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
    };
  }, []);

  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-navy">
      <div className="absolute inset-y-0 left-1/2 border-l-[3px] border-dashed border-[#5B6EF5]" />
      <div ref={leftRef} className="absolute left-[6%] top-[30%] h-[28%] w-[4%] bg-coin" />
      <div ref={rightRef} className="absolute left-[90%] top-[42%] h-[28%] w-[4%] bg-tomato" />
      <div ref={ballRef} className="absolute left-[64%] top-[44%] h-[7%] w-[5%] bg-white" />
    </div>
  );
};

export default AttractScreen;
