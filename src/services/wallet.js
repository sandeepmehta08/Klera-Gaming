import { doc, runTransaction } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export const STARTING_WALLET = { coins: 100, balance: 1000 };

const userRef = (uid) => doc(db, "user", uid);
const toPaise = (value) => Math.round(value * 100) / 100;

/** Reads the wallet, filling in starting values only where none exist yet. */
export function loadWallet(user) {
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(userRef(user.uid));
    const data = snap.exists() ? snap.data() : {};
    const patch = {};
    if (!snap.exists()) {
      patch.name = user.displayName || "Anonymous";
      patch.email = user.email ?? "";
    }
    if (data.coins === undefined) patch.coins = STARTING_WALLET.coins;
    if (data.balance === undefined) patch.balance = STARTING_WALLET.balance;
    if (Object.keys(patch).length) {
      tx.set(userRef(user.uid), patch, { merge: true });
    }
    return {
      coins: data.coins ?? STARTING_WALLET.coins,
      balance: data.balance ?? STARTING_WALLET.balance,
    };
  });
}

/** Applies a change to the saved wallet, and refuses to go below zero. */
export function changeWallet(uid, { coins = 0, balance = 0 }) {
  return runTransaction(db, async (tx) => {
    const snap = await tx.get(userRef(uid));
    const data = snap.data() ?? {};
    const next = {
      coins: (data.coins ?? 0) + coins,
      balance: toPaise((data.balance ?? STARTING_WALLET.balance) + balance),
    };
    if (next.coins < 0 || next.balance < 0) {
      throw new Error("insufficient-funds");
    }
    tx.update(userRef(uid), next);
    return next;
  });
}
