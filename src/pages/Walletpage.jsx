import { useState } from "react";
import { doc, updateDoc } from "firebase/firestore";
import {
  FaCoins,
  FaExchangeAlt,
  FaMoneyBillWave,
  FaUniversity,
  FaWallet,
} from "react-icons/fa";
import { db } from "../firebase/firebaseConfig";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../context/ToastContext";
import { useCountUp } from "../hooks/useCountUp";
import { validatePositiveAmount } from "../utils/validation";

const ActionCard = ({
  icon,
  accent,
  title,
  helper,
  children,
  buttonLabel,
  onSubmit,
  disabled,
  delay = 0,
}) => (
  <div
    style={{ animationDelay: `${delay}ms` }}
    className={`group relative bg-gray-900/70 border-2 ${accent.border} rounded-2xl p-5 flex flex-col gap-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-all duration-300 hover:-translate-y-1 animate-fade-in-up motion-reduce:animate-none ${accent.hoverGlow}`}
  >
    <div className="flex items-center gap-3">
      <span
        className={`h-10 w-10 shrink-0 rounded-full flex items-center justify-center text-lg transition-transform group-hover:animate-float motion-reduce:group-hover:animate-none ${accent.iconBg} ${accent.iconText}`}
      >
        {icon}
      </span>
      <div>
        <h3 className="font-monument uppercase tracking-wide text-sm text-white leading-tight">
          {title}
        </h3>
        {helper && (
          <p className="font-digital text-[11px] text-gray-500 mt-0.5">
            {helper}
          </p>
        )}
      </div>
    </div>

    <div className="flex flex-col gap-2">{children}</div>

    <button
      onClick={onSubmit}
      disabled={disabled}
      className={`mt-1 py-2.5 rounded-full font-monument uppercase tracking-wide text-xs transition-all duration-150 active:translate-y-[3px] disabled:opacity-40 disabled:cursor-not-allowed disabled:active:translate-y-0 ${accent.button}`}
    >
      {buttonLabel}
    </button>
  </div>
);

const inputClass =
  "w-full p-2.5 rounded-lg bg-black/60 border border-gray-700 text-white text-sm font-digital placeholder:text-gray-600 placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent";

const WalletPage = () => {
  const { user, coins, balance, walletLoading, refreshWallet } = useAuth();
  const { showToast } = useToast();
  const displayedCoins = useCountUp(coins, !walletLoading);
  const displayedBalance = useCountUp(balance, !walletLoading);

  const [buyAmount, setBuyAmount] = useState("");
  const [sellAmount, setSellAmount] = useState("");
  const [cashAmount, setCashAmount] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [upiId, setUpiId] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const runAction = async (fn) => {
    if (!user) {
      showToast("Please log in to manage your wallet.", "error");
      return;
    }
    setSubmitting(true);
    try {
      await fn();
    } catch (error) {
      console.error(error);
      showToast("Something went wrong. Please try again.", "error");
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddCash = () =>
    runAction(async () => {
      const error = validatePositiveAmount(cashAmount);
      if (error) return showToast(error, "error");

      const cashToAdd = parseFloat(cashAmount);
      const userRef = doc(db, "user", user.uid);
      await updateDoc(userRef, { balance: balance + cashToAdd });
      await refreshWallet();
      setCashAmount("");
      showToast(
        `Test mode: ₹${cashToAdd} added to your wallet (no real payment was processed).`,
        "success"
      );
    });

  const handleAddCoins = () =>
    runAction(async () => {
      const error = validatePositiveAmount(buyAmount, { max: balance });
      if (error) return showToast(error, "error");

      const cost = parseInt(buyAmount, 10);
      const userRef = doc(db, "user", user.uid);
      await updateDoc(userRef, { coins: coins + cost, balance: balance - cost });
      await refreshWallet();
      setBuyAmount("");
      showToast("Coins purchased successfully!", "success");
    });

  const handleSellCoins = () =>
    runAction(async () => {
      const error = validatePositiveAmount(sellAmount, { max: coins });
      if (error) return showToast(error, "error");

      const coinsToSell = parseInt(sellAmount, 10);
      const profit = coinsToSell * 0.8;
      const userRef = doc(db, "user", user.uid);
      await updateDoc(userRef, { coins: coins - coinsToSell, balance: balance + profit });
      await refreshWallet();
      setSellAmount("");
      showToast("Coins sold successfully!", "success");
    });

  const handleWithdrawCash = () =>
    runAction(async () => {
      const amountError = validatePositiveAmount(withdrawAmount, { max: balance });
      if (amountError) return showToast(amountError, "error");
      if (!upiId.trim()) return showToast("Enter a valid UPI ID.", "error");

      const amountToWithdraw = parseFloat(withdrawAmount);
      const userRef = doc(db, "user", user.uid);
      await updateDoc(userRef, { balance: balance - amountToWithdraw });
      await refreshWallet();
      setWithdrawAmount("");
      setUpiId("");
      showToast(
        `Test mode: ₹${amountToWithdraw} withdrawal to ${upiId} recorded (no real payout was sent).`,
        "success"
      );
    });

  return (
    <div className="relative min-h-screen bg-[#0b0e14] text-white px-4 py-16 md:py-20 overflow-hidden">
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-80 w-[640px] rounded-full bg-yellow-500/10 blur-3xl"
        aria-hidden="true"
      />
      {/* scanline texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, #fff 0px, #fff 1px, transparent 1px, transparent 3px)",
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <span className="h-12 w-12 rounded-full bg-yellow-400/10 border border-yellow-400/30 text-yellow-400 flex items-center justify-center text-xl drop-shadow-[0_0_10px_rgba(250,204,21,0.45)]">
              <FaWallet />
            </span>
            <div>
              <p className="font-digital text-[11px] tracking-[0.25em] text-cyan-400/70 uppercase">
                {"// Arcade Cashier"}
              </p>
              <h1 className="font-monument uppercase text-2xl md:text-3xl leading-tight drop-shadow-[0_0_14px_rgba(250,204,21,0.35)]">
                Game Wallet
              </h1>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 font-digital text-xs text-gray-500">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-glow-pulse motion-reduce:animate-none" />
            ONLINE
          </div>
        </div>

        {/* ticket-tear divider */}
        <div className="border-t-2 border-dashed border-gray-700/70 mb-8" />

        {/* Stats — LED readouts */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div
            style={{ animationDelay: "0ms" }}
            className="animate-fade-in-up motion-reduce:animate-none bg-black rounded-2xl border-2 border-yellow-500/30 p-5 text-center shadow-[0_0_30px_-10px_rgba(250,204,21,0.25)]"
          >
            <p className="font-digital text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-2">
              Your Coins
            </p>
            <p className="font-digital text-4xl font-bold text-yellow-400 drop-shadow-[0_0_12px_rgba(250,204,21,0.6)] animate-glow-pulse motion-reduce:animate-none tabular-nums">
              {walletLoading ? "····" : displayedCoins}
            </p>
          </div>
          <div
            style={{ animationDelay: "80ms" }}
            className="animate-fade-in-up motion-reduce:animate-none bg-black rounded-2xl border-2 border-emerald-500/30 p-5 text-center shadow-[0_0_30px_-10px_rgba(16,185,129,0.25)]"
          >
            <p className="font-digital text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-2">
              Wallet Balance
            </p>
            <p className="font-digital text-4xl font-bold text-emerald-400 drop-shadow-[0_0_12px_rgba(16,185,129,0.6)] animate-glow-pulse motion-reduce:animate-none tabular-nums">
              {walletLoading ? "····" : `₹${displayedBalance}`}
            </p>
          </div>
        </div>

        {!user && (
          <div className="mb-6 text-center text-sm text-yellow-400 bg-yellow-400/10 border border-yellow-400/30 rounded-lg py-2.5">
            Log in to manage your wallet.
          </div>
        )}

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <ActionCard
            icon={<FaMoneyBillWave />}
            accent={{
              border: "border-emerald-500/30",
              iconBg: "bg-emerald-500/15",
              iconText: "text-emerald-400",
              hoverGlow: "hover:shadow-[0_0_28px_-6px_rgba(16,185,129,0.45)] hover:border-emerald-500/60",
              button:
                "bg-emerald-500 text-white shadow-[0_4px_0_0_#065f46] active:shadow-[0_1px_0_0_#065f46]",
            }}
            title="Add Cash"
            helper="TOP UP WALLET BALANCE"
            buttonLabel="Add Cash"
            onSubmit={handleAddCash}
            disabled={submitting}
            delay={160}
          >
            <label htmlFor="cashAmount" className="sr-only">
              Cash amount
            </label>
            <input
              id="cashAmount"
              type="number"
              placeholder="₹ Amount"
              value={cashAmount}
              onChange={(e) => setCashAmount(e.target.value)}
              className={inputClass}
            />
          </ActionCard>

          <ActionCard
            icon={<FaCoins />}
            accent={{
              border: "border-sky-500/30",
              iconBg: "bg-sky-500/15",
              iconText: "text-sky-400",
              hoverGlow: "hover:shadow-[0_0_28px_-6px_rgba(14,165,233,0.45)] hover:border-sky-500/60",
              button:
                "bg-sky-500 text-white shadow-[0_4px_0_0_#075985] active:shadow-[0_1px_0_0_#075985]",
            }}
            title="Buy Coins"
            helper="1 COIN = ₹1, FROM BALANCE"
            buttonLabel="Buy Coins"
            onSubmit={handleAddCoins}
            disabled={submitting}
            delay={220}
          >
            <label htmlFor="buyAmount" className="sr-only">
              Coins to buy
            </label>
            <input
              id="buyAmount"
              type="number"
              placeholder="Coins"
              value={buyAmount}
              onChange={(e) => setBuyAmount(e.target.value)}
              className={inputClass}
            />
          </ActionCard>

          <ActionCard
            icon={<FaExchangeAlt />}
            accent={{
              border: "border-amber-500/30",
              iconBg: "bg-amber-500/15",
              iconText: "text-amber-400",
              hoverGlow: "hover:shadow-[0_0_28px_-6px_rgba(245,158,11,0.45)] hover:border-amber-500/60",
              button:
                "bg-amber-500 text-black shadow-[0_4px_0_0_#92400e] active:shadow-[0_1px_0_0_#92400e]",
            }}
            title="Sell Coins"
            helper="RETURNS 80% OF VALUE"
            buttonLabel="Sell Coins"
            onSubmit={handleSellCoins}
            disabled={submitting}
            delay={280}
          >
            <label htmlFor="sellAmount" className="sr-only">
              Coins to sell
            </label>
            <input
              id="sellAmount"
              type="number"
              placeholder="Coins to sell"
              value={sellAmount}
              onChange={(e) => setSellAmount(e.target.value)}
              className={inputClass}
            />
          </ActionCard>

          <ActionCard
            icon={<FaUniversity />}
            accent={{
              border: "border-violet-500/30",
              iconBg: "bg-violet-500/15",
              iconText: "text-violet-400",
              hoverGlow: "hover:shadow-[0_0_28px_-6px_rgba(139,92,246,0.45)] hover:border-violet-500/60",
              button:
                "bg-violet-500 text-white shadow-[0_4px_0_0_#5b21b6] active:shadow-[0_1px_0_0_#5b21b6]",
            }}
            title="Withdraw"
            helper="SEND BALANCE TO UPI ID"
            buttonLabel="Withdraw"
            onSubmit={handleWithdrawCash}
            disabled={submitting}
            delay={340}
          >
            <label htmlFor="withdrawAmount" className="sr-only">
              Withdrawal amount
            </label>
            <input
              id="withdrawAmount"
              type="number"
              placeholder="₹ Amount"
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className={inputClass}
            />
            <label htmlFor="upiId" className="sr-only">
              UPI ID
            </label>
            <input
              id="upiId"
              type="text"
              placeholder="Enter UPI ID"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className={inputClass}
            />
          </ActionCard>
        </div>
      </div>
    </div>
  );
};

export default WalletPage;
