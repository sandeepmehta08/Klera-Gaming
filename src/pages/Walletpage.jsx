import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useCountUp } from "../hooks/useCountUp";
import { formatNumber, formatRupees } from "../utils/format";
import { quoteWalletAction } from "../utils/walletQuote";

const ACTIONS = [
  { id: "buy", label: "Buy coins", ask: "How many coins do you want?" },
  { id: "sell", label: "Sell coins", ask: "How many coins do you want to sell?" },
  { id: "add", label: "Add cash", ask: "How much cash do you want to add?" },
  { id: "withdraw", label: "Withdraw", ask: "How much do you want to withdraw?" },
];
const PRESETS = [50, 100, 250, 500];

const Balance = ({ label, children }) => (
  <div className="flex flex-col justify-between gap-x-6 gap-y-1.5 border-b-4 border-ink py-2 lg:flex-row lg:items-center lg:py-[clamp(10px,2.4svh,20px)]">
    <span className="text-[15px] font-medium leading-none lg:text-xl">{label}</span>
    <span className="flex items-center gap-2 font-display text-[36px] lg:gap-3.5 lg:text-[clamp(60px,10svh,82px)] leading-[0.8]">
      {children}
    </span>
  </div>
);

const WalletPage = () => {
  const {
    isLoggedIn,
    authLoading,
    coins,
    balance,
    walletStatus,
    updateWallet,
    reloadWallet,
  } = useAuth();
  const [actionId, setActionId] = useState("buy");
  const [amount, setAmount] = useState("100");
  const [upiId, setUpiId] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const ready = isLoggedIn && walletStatus === "ready";
  const shownCoins = useCountUp(coins, ready);
  const shownBalance = useCountUp(balance, ready);

  const action = ACTIONS.find(({ id }) => id === actionId);
  const quote = quoteWalletAction(actionId, amount, { coins, balance }, upiId);
  const isCash = actionId === "add" || actionId === "withdraw";
  const blocked = !ready || submitting || !!quote.error;

  const edit = (setter) => (value) => {
    setter(value);
    setResult(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (blocked) return;
    setSubmitting(true);
    setResult(null);
    try {
      await updateWallet(quote.change);
      setResult({ ok: true, text: quote.done });
    } catch (error) {
      console.error("Wallet update failed:", error);
      setResult({
        ok: false,
        text:
          error.message === "insufficient-funds"
            ? "Your balance changed. Reload the page and try again."
            : "That didn't go through, so nothing changed. Please try again.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const message = result ?? (ready && quote.error ? { ok: false, text: quote.error } : null);

  return (
    <main className="flex flex-1 items-center bg-coin">
      <div className="page flex flex-col gap-x-[72px] gap-y-2 pb-4 pt-1.5 lg:pt-2.5 lg:flex-row lg:items-center">
        <div className="grid min-w-0 grid-cols-2 items-center gap-x-5 gap-y-2 lg:flex lg:flex-[1_1_300px] lg:flex-col lg:items-stretch lg:gap-6">
          <h1 className="font-display text-[44px] leading-[0.8] lg:text-[clamp(60px,12svh,92px)]">
            Coin store
          </h1>
          <div className="order-last col-span-2 grid grid-cols-2 gap-x-5 border-t-4 lg:order-none border-ink lg:block">
            <Balance label="Your coins">
              <img src="/art/coin.png" alt="" className="pixel h-6 w-6 lg:h-14 lg:w-14" />
              {ready ? formatNumber(shownCoins) : "–"}
            </Balance>
            <Balance label="Wallet cash">
              {ready ? (
                <span>
                  <span className="font-sans text-[0.63em] font-bold">₹</span>
                  {formatRupees(shownBalance).slice(1)}
                </span>
              ) : (
                "–"
              )}
            </Balance>
          </div>
          <p className="max-w-[460px] text-[13px] leading-tight lg:text-[17px] lg:leading-snug">
            <strong>Klera is in test mode.</strong>{" "}
            <span className="hidden lg:inline">
              You can try every button here.{" "}
            </span>
            No real money is charged or paid out.
          </p>
        </div>

        <div className="min-w-0 border-4 lg:flex-[1.5_1_320px] border-ink bg-white shadow-cabinet">
          <div
            role="group"
            aria-label="What do you want to do?"
            className="grid grid-cols-4 gap-1 bg-ink"
          >
            {ACTIONS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={id === actionId}
                onClick={() => edit(setActionId)(id)}
                className={`min-h-[46px] text-sm lg:min-h-[52px] font-bold sm:text-[17px] ${
                  id === actionId
                    ? "bg-white text-ink"
                    : "bg-ink text-white hover:bg-navy"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-[clamp(9px,1.5svh,20px)] p-[clamp(12px,1.8svh,32px)] lg:gap-[clamp(10px,2svh,20px)] lg:p-[clamp(14px,2.6svh,32px)]"
          >
            <div className="grid grid-cols-[1fr_2fr] gap-2 sm:grid-cols-2">
              <label
                htmlFor="amount"
                className="col-span-2 font-bold leading-tight sm:text-lg lg:text-xl"
              >
                {action.ask}
              </label>
              <input
                id="amount"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={amount}
                onChange={(event) => edit(setAmount)(event.target.value)}
                className="field h-[46px] px-2.5 font-display text-[30px] sm:px-4 sm:text-[42px] lg:h-[56px]"
              />
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                {PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => edit(setAmount)(String(preset))}
                    className={`min-h-[46px] border-2 border-ink text-[15px] font-bold sm:text-[17px] ${
                      Number(amount) === preset ? "bg-coin" : "bg-white hover:bg-[#fff1b8]"
                    }`}
                  >
                    {isCash ? formatRupees(preset) : preset}
                  </button>
                ))}
              </div>
            </div>

            {actionId === "withdraw" && (
              <div className="flex flex-col gap-1.5 sm:gap-2">
                <label htmlFor="upi" className="font-bold leading-tight sm:text-lg">
                  Which UPI ID should it go to?
                </label>
                <input
                  id="upi"
                  type="text"
                  placeholder="name@bank"
                  value={upiId}
                  onChange={(event) => edit(setUpiId)(event.target.value)}
                  className="field h-[46px] text-lg lg:h-[50px]"
                />
              </div>
            )}

            {ready && (
              <dl className="grid grid-cols-3 gap-x-3">
                {[
                  quote.line,
                  ["Coins after", formatNumber(quote.after.coins)],
                  ["Wallet cash after", formatRupees(quote.after.balance)],
                ].map(([label, value]) => (
                  <div key={label} className="flex flex-col justify-between">
                    <dt className="text-[13px] leading-tight sm:text-[15px]">{label}</dt>
                    <dd className="font-bold leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
            )}

            {!authLoading && !isLoggedIn && (
              <Link to="/login" state={{ from: "/store" }} className="btn-coin min-h-[46px] lg:min-h-[54px] text-xl">
                Log in to use the store
              </Link>
            )}
            {isLoggedIn && walletStatus === "error" && (
              <button
                type="button"
                onClick={reloadWallet}
                className="btn-coin min-h-[46px] lg:min-h-[54px] text-xl"
              >
                We couldn&apos;t load your wallet. Try again
              </button>
            )}
            {isLoggedIn && walletStatus !== "error" && (
              <button
                type="submit"
                disabled={blocked}
                className="btn min-h-[46px] lg:min-h-[54px] bg-cobalt text-lg text-white shadow-press lg:text-xl hover:bg-floor active:translate-y-1 disabled:translate-y-0 disabled:cursor-not-allowed disabled:bg-mist disabled:text-ink"
              >
                {submitting && "Saving…"}
                {!submitting && (!ready ? "Loading your wallet…" : quote.button)}
              </button>
            )}

            <p
              role="status"
              className={`font-bold leading-6 sm:min-h-[24px] ${
                message?.ok ? "text-success" : "text-danger"
              }`}
            >
              {message?.text}
            </p>
          </form>
        </div>
      </div>
    </main>
  );
};

export default WalletPage;
