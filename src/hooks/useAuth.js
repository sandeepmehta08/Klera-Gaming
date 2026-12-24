import { useCallback, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";

const DEFAULT_WALLET = { coins: 0, balance: 1000 };

export function useAuth() {
  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState(DEFAULT_WALLET);
  const [authLoading, setAuthLoading] = useState(true);
  const [walletLoading, setWalletLoading] = useState(false);

  const fetchWallet = useCallback(async (uid) => {
    setWalletLoading(true);
    try {
      const userRef = doc(db, "user", uid);
      const userSnap = await getDoc(userRef);
      if (userSnap.exists()) {
        const data = userSnap.data();
        setWallet({
          coins: data.coins ?? 0,
          balance: data.balance ?? 1000,
        });
      } else {
        await setDoc(userRef, { email: auth.currentUser?.email ?? "", ...DEFAULT_WALLET });
        setWallet(DEFAULT_WALLET);
      }
    } finally {
      setWalletLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
      if (currentUser) {
        fetchWallet(currentUser.uid);
      } else {
        setWallet(DEFAULT_WALLET);
      }
    });
    return () => unsubscribe();
  }, [fetchWallet]);

  const refreshWallet = useCallback(() => {
    if (user) return fetchWallet(user.uid);
  }, [user, fetchWallet]);

  return {
    user,
    isLoggedIn: !!user,
    authLoading,
    coins: wallet.coins,
    balance: wallet.balance,
    walletLoading,
    refreshWallet,
  };
}
