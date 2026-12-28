import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { AuthContext } from "../hooks/useAuth";
import { changeWallet, loadWallet } from "../services/wallet";

const EMPTY_WALLET = { coins: 0, balance: 0 };

/** One shared copy of the signed-in user and wallet for the whole app. */
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [wallet, setWallet] = useState(EMPTY_WALLET);
  const [walletStatus, setWalletStatus] = useState("idle");
  const currentUid = useRef(null);

  const fetchWallet = useCallback(async (nextUser) => {
    setWalletStatus("loading");
    try {
      const next = await loadWallet(nextUser);
      if (currentUid.current !== nextUser.uid) return;
      setWallet(next);
      setWalletStatus("ready");
    } catch (error) {
      console.error("Could not load wallet:", error);
      if (currentUid.current === nextUser.uid) setWalletStatus("error");
    }
  }, []);

  useEffect(
    () =>
      onAuthStateChanged(auth, (nextUser) => {
        currentUid.current = nextUser?.uid ?? null;
        setUser(nextUser);
        setAuthLoading(false);
        setWallet(EMPTY_WALLET);
        if (nextUser) fetchWallet(nextUser);
        else setWalletStatus("idle");
      }),
    [fetchWallet]
  );

  const updateWallet = useCallback(
    async (change) => {
      const uid = user.uid;
      const next = await changeWallet(uid, change);
      if (currentUid.current === uid) setWallet(next);
    },
    [user]
  );

  const value = useMemo(
    () => ({
      user,
      isLoggedIn: !!user,
      authLoading,
      coins: wallet.coins,
      balance: wallet.balance,
      walletStatus,
      updateWallet,
      reloadWallet: () => user && fetchWallet(user),
    }),
    [user, authLoading, wallet, walletStatus, updateWallet, fetchWallet]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
