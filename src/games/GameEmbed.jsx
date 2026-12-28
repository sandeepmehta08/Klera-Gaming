import { useEffect, useState } from "react";
import { findGame } from "../data/games";
import GameShell from "./GameShell";

const SLOW_LOAD_NOTICE_MS = 15000;
const CELLS = Array.from({ length: 10 }, (_, index) => index);

const GameEmbed = ({ slug, src, title, howToStart }) => {
  const [frameLoaded, setFrameLoaded] = useState(false);
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsSlow(true), SLOW_LOAD_NOTICE_MS);
    return () => clearTimeout(timer);
  }, []);

  return (
    <GameShell
      title={title}
      note={
        <>
          <p className="max-w-[820px]">
            Press <strong>Play Now</strong> and wait 20 to 60 seconds.{" "}
            {howToStart ?? (
              <>
                Then press <strong>Enter</strong> to start.
              </>
            )}{" "}
            Move with the <strong>arrow keys</strong>, and use{" "}
            <strong>Z</strong> and <strong>X</strong> as buttons. Leaving this
            page ends your play.
          </p>
          <a
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center font-bold text-coin underline"
          >
            Stuck? Open in a new tab
          </a>
        </>
      }
    >
      <div className="relative h-[--game] overflow-hidden bg-ink">
        {!frameLoaded && (
          <div className="absolute inset-0 z-10 flex flex-col">
            <img
              src={findGame(slug).art}
              alt=""
              className="pixel block min-h-0 w-full flex-[1_1_0] object-cover object-[50%_88%]"
            />
            <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-4 bg-ink p-[clamp(18px,2.4vw,30px)]">
              <div role="status" className="min-w-0 flex-[1_1_240px]">
                <p className="mb-1.5 font-display text-[38px] leading-[0.85]">
                  Loading your game
                </p>
                <p className="leading-normal text-mist">
                  {isSlow
                    ? "This is taking longer than usual. You can also open it in a new tab below."
                    : "Connecting to the game service."}
                </p>
              </div>
              <div aria-hidden="true" className="flex gap-1.5">
                {CELLS.map((cell) => (
                  <span
                    key={cell}
                    style={{ animationDelay: `${cell * 0.22 - 2.2}s` }}
                    className="h-7 w-4 animate-load-cell bg-coin motion-reduce:animate-none"
                  />
                ))}
              </div>
            </div>
          </div>
        )}
        <iframe
          src={src}
          title={title}
          className="block h-full w-full border-0"
          allowFullScreen
          onLoad={() => setFrameLoaded(true)}
        />
      </div>
    </GameShell>
  );
};

export default GameEmbed;
