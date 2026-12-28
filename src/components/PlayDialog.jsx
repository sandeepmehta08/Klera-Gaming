import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { grantPass } from "../services/playPass";
import { formatNumber } from "../utils/format";

const Row = ({ label, value, total }) => (
  <div
    className={`flex justify-between gap-4 ${
      total ? "border-t-2 border-ink pt-2" : ""
    }`}
  >
    <span>{label}</span>
    <strong>{value}</strong>
  </div>
);

/** Shows what a game costs and what is left, then takes the coins. */
const PlayDialog = ({ game, onClose }) => {
  const { user, isLoggedIn, coins, walletStatus, updateWallet, reloadWallet } = useAuth();
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState("");
  const panelRef = useRef(null);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const gamePath = `/games/${game.slug}`;

  useEffect(() => {
    const opener = document.activeElement;
    panelRef.current.focus();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
      opener?.focus?.();
    };
  }, []);

  const handleKeyDown = (event) => {
    if (event.key === "Escape" && !paying) onClose();
    if (event.key !== "Tab") return;
    const items = panelRef.current.querySelectorAll("a, button:not(:disabled)");
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;
    if (event.shiftKey && (active === first || active === panelRef.current)) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first?.focus();
    }
  };

  const handlePlay = async () => {
    setPaying(true);
    setError("");
    try {
      await updateWallet({ coins: -game.cost });
      onClose();
      grantPass(game.slug, user.uid);
      if (pathname !== gamePath) navigate(gamePath);
    } catch (err) {
      console.error("Could not start game:", err);
      setPaying(false);
      setError(
        err.message === "insufficient-funds"
          ? "You don't have enough coins for this game."
          : "We couldn't take your coins, so nothing was charged. Please try again."
      );
    }
  };

  const ready = walletStatus === "ready";
  const left = coins - game.cost;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-ink/80 p-4"
      onClick={(event) =>
        event.target === event.currentTarget && !paying && onClose()
      }
      onKeyDown={handleKeyDown}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="play-title"
        tabIndex={-1}
        className="m-auto w-full max-w-[440px] border-4 border-ink bg-white text-ink !shadow-none !outline-none"
      >
        <img
          src={game.art}
          alt=""
          className="pixel block h-[clamp(140px,28vh,220px)] w-full object-cover"
        />
        <div className="flex flex-col gap-4 p-6">
          <h2 id="play-title" className="font-display text-[46px] leading-[0.85]">
            Play {game.name}?
          </h2>

          {!isLoggedIn && (
            <>
              <p>
                This game costs {game.cost} coins. Sign up and you start with
                100.
              </p>
              <Link to="/login" state={{ from: gamePath }} className="btn-coin">
                Log in to play
              </Link>
            </>
          )}

          {isLoggedIn && walletStatus === "error" && (
            <>
              <p role="alert">We couldn&apos;t load your coins.</p>
              <button type="button" onClick={reloadWallet} className="btn-coin">
                Try again
              </button>
            </>
          )}

          {isLoggedIn && walletStatus !== "error" && (
            <>
              <div className="flex flex-col gap-2">
                <Row
                  label="You have"
                  value={ready ? `${formatNumber(coins)} coins` : "Loading…"}
                />
                <Row label="This game costs" value={`${game.cost} coins`} />
                {ready &&
                  (left >= 0 ? (
                    <Row
                      total
                      label="Left after this play"
                      value={`${formatNumber(left)} coins`}
                    />
                  ) : (
                    <Row total label="You still need" value={`${-left} coins`} />
                  ))}
              </div>
              {ready && left < 0 ? (
                <Link to="/store" className="btn-coin">
                  Get more coins
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={handlePlay}
                  disabled={!ready || paying}
                  className="btn-coin disabled:cursor-wait disabled:bg-mist"
                >
                  {paying ? "Starting…" : `Insert ${game.cost} coins`}
                </button>
              )}
            </>
          )}

          {error && (
            <p role="alert" className="font-bold text-danger">
              {error}
            </p>
          )}

          <button
            type="button"
            onClick={onClose}
            disabled={paying}
            className="min-h-[48px] font-bold underline"
          >
            Not now
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayDialog;
