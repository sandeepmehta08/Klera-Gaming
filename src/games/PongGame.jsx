import { useEffect, useRef, useState } from "react";

const paddleSpeed = 7;
const paddleHeight = 100;
const paddleWidth = 10;
const canvasWidth = 800;
const canvasHeight = 400;
const maxScore = 5;
const initialBallSpeed = 5;

const createInitialGameState = () => ({
  ballSpeed: initialBallSpeed,
  ball: {
    x: canvasWidth / 2,
    y: canvasHeight / 2,
    dx: initialBallSpeed,
    dy: initialBallSpeed,
    radius: 10,
  },
  leftPaddle: {
    x: 20,
    y: canvasHeight / 2 - paddleHeight / 2,
    dy: 0,
  },
  rightPaddle: {
    x: canvasWidth - 30,
    y: canvasHeight / 2 - paddleHeight / 2,
    dy: 0,
  },
  scores: { left: 0, right: 0 },
});

const PongGame = () => {
  const canvasRef = useRef(null);
  const gameStateRef = useRef(createInitialGameState());
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState("");

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    const state = gameStateRef.current;

    const drawRect = (x, y, width, height, color) => {
      context.fillStyle = color;
      context.fillRect(x, y, width, height);
    };

    const drawCircle = (x, y, radius, color) => {
      context.fillStyle = color;
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.closePath();
      context.fill();
    };

    const drawText = (text, x, y, color) => {
      context.fillStyle = color;
      context.font = "30px Arial";
      context.fillText(text, x, y);
    };

    const render = () => {
      const { ball, leftPaddle, rightPaddle, scores } = state;
      drawRect(0, 0, canvasWidth, canvasHeight, "black");

      drawRect(leftPaddle.x, leftPaddle.y, paddleWidth, paddleHeight, "white");
      drawRect(rightPaddle.x, rightPaddle.y, paddleWidth, paddleHeight, "white");

      drawCircle(ball.x, ball.y, ball.radius, "red");

      drawText(scores.left, canvasWidth / 4, 50, "white");
      drawText(scores.right, (3 * canvasWidth) / 4, 50, "white");
    };

    const resetBall = () => {
      const { ball, ballSpeed } = state;
      ball.x = canvasWidth / 2;
      ball.y = canvasHeight / 2;
      ball.dx = ballSpeed * (Math.random() > 0.5 ? 1 : -1);
      ball.dy = ballSpeed * (Math.random() > 0.5 ? 1 : -1);
    };

    const update = () => {
      const { ball, leftPaddle, rightPaddle, scores } = state;

      leftPaddle.y += leftPaddle.dy;
      rightPaddle.y += rightPaddle.dy;

      if (leftPaddle.y < 0) leftPaddle.y = 0;
      if (leftPaddle.y > canvasHeight - paddleHeight)
        leftPaddle.y = canvasHeight - paddleHeight;
      if (rightPaddle.y < 0) rightPaddle.y = 0;
      if (rightPaddle.y > canvasHeight - paddleHeight)
        rightPaddle.y = canvasHeight - paddleHeight;

      ball.x += ball.dx;
      ball.y += ball.dy;

      if (ball.y - ball.radius < 0 || ball.y + ball.radius > canvasHeight) {
        ball.dy = -ball.dy;
      }

      if (
        ball.x - ball.radius < leftPaddle.x + paddleWidth &&
        ball.y > leftPaddle.y &&
        ball.y < leftPaddle.y + paddleHeight
      ) {
        ball.dx = -ball.dx;
        state.ballSpeed += 0.5;
      }

      if (
        ball.x + ball.radius > rightPaddle.x &&
        ball.y > rightPaddle.y &&
        ball.y < rightPaddle.y + paddleHeight
      ) {
        ball.dx = -ball.dx;
        state.ballSpeed += 0.01;
      }

      if (ball.x - ball.radius < 0) {
        scores.right += 1;
        resetBall();
      }
      if (ball.x + ball.radius > canvasWidth) {
        scores.left += 1;
        resetBall();
      }

      if (scores.left >= maxScore || scores.right >= maxScore) {
        setGameOver(true);
        setWinner(scores.left >= maxScore ? "Player 1" : "Player 2");
      }
    };

    let animationFrameId;
    const gameLoop = () => {
      if (!gameOver) {
        update();
        render();
        animationFrameId = requestAnimationFrame(gameLoop);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === "w") state.leftPaddle.dy = -paddleSpeed;
      if (e.key === "s") state.leftPaddle.dy = paddleSpeed;
      if (e.key === "ArrowUp") state.rightPaddle.dy = -paddleSpeed;
      if (e.key === "ArrowDown") state.rightPaddle.dy = paddleSpeed;
    };

    const handleKeyUp = (e) => {
      if (e.key === "w" || e.key === "s") state.leftPaddle.dy = 0;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") state.rightPaddle.dy = 0;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    gameLoop();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameOver]);

  const handlePlayAgain = () => {
    gameStateRef.current = createInitialGameState();
    setWinner("");
    setGameOver(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      {gameOver ? (
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">{winner} Wins!</h1>
          <button
            onClick={handlePlayAgain}
            className="bg-yellow-500 text-black px-6 py-2 rounded-full font-semibold hover:bg-yellow-600"
          >
            Play Again
          </button>
        </div>
      ) : (
        <canvas
          ref={canvasRef}
          width={800}
          height={400}
          className="border-2 border-white"
        ></canvas>
      )}
    </div>
  );
};

export default PongGame;
