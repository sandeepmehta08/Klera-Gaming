import { useEffect, useRef, useState } from "react";
import PlayDialog from "../components/PlayDialog";
import { findGame } from "../data/games";
import { finishPlay } from "../services/playPass";
import GameShell from "./GameShell";
import {
  MAX_SCORE,
  PADDLE,
  TABLE,
  advancePong,
  createPong,
  placePaddle,
  pongWinner,
} from "./pongEngine";

const KEYS = {
  w: ["left", -1],
  s: ["left", 1],
  arrowup: ["right", -1],
  arrowdown: ["right", 1],
};

const draw = (context, { ball, left, right, scores }) => {
  const rect = (x, y, width, height, colour) => {
    context.fillStyle = colour;
    context.fillRect(x, y, width, height);
  };
  rect(0, 0, TABLE.width, TABLE.height, "#141A66");
  for (let y = 8; y < TABLE.height; y += 32) {
    rect(TABLE.width / 2 - 2, y, 4, 16, "#5B6EF5");
  }
  rect(left.x, left.y, PADDLE.width, PADDLE.height, "#FFCE2E");
  rect(right.x, right.y, PADDLE.width, PADDLE.height, "#FF4D3D");
  rect(ball.x - ball.radius, ball.y - ball.radius, ball.radius * 2, ball.radius * 2, "white");
  context.fillStyle = "white";
  context.font = '56px "Jersey 10", monospace';
  context.fillText(scores.left, TABLE.width / 4, 50);
  context.fillText(scores.right, (3 * TABLE.width) / 4, 50);
};

const PongGame = () => {
  const canvasRef = useRef(null);
  const gameRef = useRef(null);
  if (!gameRef.current) gameRef.current = createPong();
  const [winner, setWinner] = useState("");
  const [asking, setAsking] = useState(false);

  useEffect(() => {
    const game = gameRef.current;
    const context = canvasRef.current.getContext("2d");
    let frame;
    let last;
    let spare = 0;

    const loop = (now) => {
      spare = advancePong(game, spare + now - (last ?? now));
      last = now;
      draw(context, game);
      const won = pongWinner(game);
      if (won) {
        finishPlay("pong");
        setWinner(won);
      } else {
        frame = requestAnimationFrame(loop);
      }
    };

    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase();
      if (!KEYS[key] || event.ctrlKey || event.metaKey || event.altKey) return;
      if (key.startsWith("arrow") && !pongWinner(game)) event.preventDefault();
      const [side, direction] = KEYS[key];
      game[side].dy = direction * PADDLE.speed;
    };
    const handleKeyUp = (event) => {
      const [side, direction] = KEYS[event.key.toLowerCase()] ?? [];
      // Letting go of one key must not stop the other one that is still held.
      if (side && Math.sign(game[side].dy) === direction) game[side].dy = 0;
    };
    const stopPaddles = () => {
      game.left.dy = 0;
      game.right.dy = 0;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("blur", stopPaddles);
    frame = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("blur", stopPaddles);
      cancelAnimationFrame(frame);
    };
  }, []);

  /** Each half of the table moves its own paddle, so two people can share a phone. */
  const handlePointer = (event) => {
    if (event.pointerType === "mouse" && !event.buttons) return;
    const box = canvasRef.current.getBoundingClientRect();
    const side = event.clientX - box.left < box.width / 2 ? "left" : "right";
    const y = ((event.clientY - box.top) / box.height) * TABLE.height;
    placePaddle(gameRef.current[side], y);
  };

  return (
    <GameShell
      title="Pong"
      note={
        <p className="max-w-[820px]">
          A game for two people. On a keyboard, yellow uses <strong>W</strong>{" "}
          and <strong>S</strong>, and red uses the{" "}
          <strong>up and down arrows</strong>. On a phone, each player drags on
          their own half of the table. First to {MAX_SCORE} wins.
        </p>
      }
    >
      <div className="relative bg-ink">
        <canvas
          ref={canvasRef}
          width={TABLE.width}
          height={TABLE.height}
          aria-label="Pong table"
          onPointerDown={handlePointer}
          onPointerMove={handlePointer}
          className="mx-auto block h-auto w-[min(100%,calc(var(--game)*2))] touch-none select-none"
        />
        {winner && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(10px,2vw,24px)] bg-ink/80 text-center">
            <p role="status" className="font-display text-[clamp(44px,7vw,84px)] leading-none">
              {winner} wins!
            </p>
            <button type="button" onClick={() => setAsking(true)} className="btn-coin">
              Play again
            </button>
          </div>
        )}
      </div>
      {asking && (
        <PlayDialog game={findGame("pong")} onClose={() => setAsking(false)} />
      )}
    </GameShell>
  );
};

export default PongGame;
