import { Fragment, useState } from "react";
import PlayDialog from "../components/PlayDialog";
import { findGame } from "../data/games";
import { useAuth } from "../hooks/useAuth";
import { usePlayPass } from "../services/playPass";
import GameShell from "./GameShell";

/** Only shows a game to a player who has paid for this play. */
const GameGate = ({ slug, children }) => {
  const { user, authLoading } = useAuth();
  const pass = usePlayPass(slug, user?.uid);
  const [asking, setAsking] = useState(false);
  const game = findGame(slug);

  // A new pass means a new play, so the game starts from the beginning.
  if (pass) return <Fragment key={pass.id}>{children}</Fragment>;

  return (
    <GameShell title={game.name} note={<p>One payment per play.</p>}>
      <div className="relative bg-ink">
        <img
          src={game.art}
          alt=""
          className="pixel block h-[--game] w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-4 text-center">
          <p
            role="status"
            className="font-display text-[clamp(44px,7vw,84px)] leading-[0.85]"
          >
            {authLoading ? "Loading…" : "Insert coins"}
          </p>
          {!authLoading && (
            <button type="button" onClick={() => setAsking(true)} className="btn-coin">
              Play for {game.cost} coins
            </button>
          )}
        </div>
      </div>
      {asking && <PlayDialog game={game} onClose={() => setAsking(false)} />}
    </GameShell>
  );
};

export default GameGate;
