import { formatNumber, formatRupees } from "./format";
import { validatePositiveAmount } from "./validation";

export const SELL_RATE = 0.8;

const plural = (count) =>
  `${formatNumber(count)} ${count === 1 ? "coin" : "coins"}`;

/**
 * Works out what a store action would do before anything is saved:
 * the change to the wallet, the preview lines, and any reason to block it.
 */
export function quoteWalletAction(action, rawAmount, wallet, upiId = "") {
  let error = validatePositiveAmount(rawAmount);
  const amount = error ? 0 : Number(rawAmount);
  if (!error && !Number.isSafeInteger(amount)) error = "Use a whole number.";
  const n = error ? 0 : amount;
  const payout = Math.round(n * SELL_RATE * 100) / 100;

  const quotes = {
    buy: {
      change: { coins: n, balance: -n },
      line: ["You pay from wallet cash", formatRupees(n)],
      button: `Buy ${plural(n)}`,
      done: `Done. ${plural(n)} added.`,
      short: "Not enough wallet cash. Add cash first.",
    },
    sell: {
      change: { coins: -n, balance: payout },
      line: ["You get 80% of their value", formatRupees(payout)],
      button: `Sell ${plural(n)}`,
      done: `Done. ${formatRupees(payout)} added to wallet cash.`,
      short: `You only have ${plural(wallet.coins)}.`,
    },
    add: {
      change: { coins: 0, balance: n },
      line: ["Added to wallet cash", formatRupees(n)],
      button: `Add ${formatRupees(n)}`,
      done: `Done. ${formatRupees(n)} test cash added.`,
      short: "",
    },
    withdraw: {
      change: { coins: 0, balance: -n },
      line: ["Taken from wallet cash", formatRupees(n)],
      button: `Withdraw ${formatRupees(n)}`,
      done: `Done. ${formatRupees(n)} withdrawal recorded in test mode.`,
      short: `You only have ${formatRupees(wallet.balance)}.`,
    },
  };

  const quote = quotes[action];
  const after = {
    coins: wallet.coins + quote.change.coins,
    balance: wallet.balance + quote.change.balance,
  };
  const affordable = after.coins >= 0 && after.balance >= 0;

  if (!error && !affordable) error = quote.short;
  if (!error && action === "withdraw" && !upiId.trim()) {
    error = "Enter a UPI ID to continue.";
  }

  return { ...quote, error, after: affordable ? after : wallet };
}
