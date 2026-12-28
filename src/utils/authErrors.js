const MESSAGES = {
  "auth/invalid-credential": "That email or password isn't right.",
  "auth/wrong-password": "That email or password isn't right.",
  "auth/user-not-found": "That email or password isn't right.",
  "auth/email-already-in-use": "That email already has an account. Log in instead.",
  "auth/weak-password": "Password must be at least 6 characters.",
  "auth/too-many-requests": "Too many tries. Wait a few minutes and try again.",
  "auth/network-request-failed": "No connection. Check your internet and try again.",
  "auth/popup-blocked": "Your browser blocked the Google window. Allow pop-ups and try again.",
  "auth/popup-closed-by-user": "The Google window was closed before you finished.",
  "auth/unauthorized-domain": "Google login isn't set up for this web address yet.",
};

export const authErrorMessage = (error) =>
  MESSAGES[error?.code] ?? "We couldn't log you in. Please try again.";

export const resetErrorMessage = (error) =>
  MESSAGES[error?.code] ?? "We couldn't send the reset link. Please try again.";
