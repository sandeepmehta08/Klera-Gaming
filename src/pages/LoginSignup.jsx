import { useState } from "react";
import {
  sendPasswordResetEmail,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { Link, Navigate, useLocation } from "react-router-dom";
import ArcadeScene from "../components/ArcadeScene";
import { auth, googleProvider } from "../firebase/firebaseConfig";
import { useAuth } from "../hooks/useAuth";
import { authErrorMessage, resetErrorMessage } from "../utils/authErrors";
import { validateEmail, validatePassword } from "../utils/validation";

const RESET_SENT =
  "If that email has an account, a reset link is on its way. Check your spam folder too.";

const LoginSignup = () => {
  const [isSignup, setIsSignup] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const { isLoggedIn } = useAuth();
  const from = useLocation().state?.from ?? "/";

  const title = isSignup ? "Sign up" : "Log in";

  // Back to the game or page the player came from, as soon as they're logged in.
  if (isLoggedIn) return <Navigate to={from} replace />;

  const run = async (signIn) => {
    setSubmitting(true);
    setError("");
    setNotice("");
    try {
      await signIn();
    } catch (err) {
      console.error("Login failed:", err);
      setError(authErrorMessage(err));
      setSubmitting(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const problem = validateEmail(email) || validatePassword(password);
    if (problem) {
      setError(problem);
      return;
    }
    const signIn = isSignup
      ? createUserWithEmailAndPassword
      : signInWithEmailAndPassword;
    run(() => signIn(auth, email, password));
  };

  const handleForgotPassword = async () => {
    setNotice("");
    const problem = validateEmail(email);
    setError(problem && "Type your email above first, then press Forgot password.");
    if (problem) return;
    setSubmitting(true);
    try {
      await sendPasswordResetEmail(auth, email);
      setNotice(RESET_SENT);
    } catch (err) {
      // Never reveal whether an email has an account.
      if (err.code === "auth/user-not-found") setNotice(RESET_SENT);
      else setError(resetErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-svh flex-col bg-white lg:flex-row">
      <div className="relative flex min-w-0 flex-col justify-between gap-6 lg:flex-[1.15_1_340px] overflow-hidden bg-cobalt text-white">
        <div className="flex flex-col items-start gap-[clamp(6px,3svh,40px)] px-[clamp(16px,4vw,56px)] py-3 lg:pb-0 lg:pt-6">
          <Link to="/" className="flex min-h-[44px] items-center">
            <img
              src="/art/logo.png"
              alt="Klera home"
              width="170"
              height="32"
              className="h-8 w-[170px]"
            />
          </Link>
          <p className="max-w-[540px] font-display text-[clamp(30px,min(5.1vw,9svh),72px)] leading-[0.8] [text-wrap:balance]">
            Your first 100 coins are on us
          </p>
        </div>
        <div className="login-scene mx-auto hidden lg:block">
          <ArcadeScene>
            <div
              aria-hidden="true"
              className="flex h-full items-center justify-center bg-navy text-center font-display text-[clamp(18px,2.8vw,40px)] leading-[0.8] text-coin"
            >
              Insert coin
            </div>
          </ArcadeScene>
        </div>
      </div>

      <main className="flex min-w-0 flex-1 items-center justify-center px-[clamp(16px,4vw,56px)] py-4 lg:basis-[340px]">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full max-w-[420px] flex-col gap-[clamp(9px,2.2svh,22px)]"
        >
          <h1 className="font-display text-[clamp(44px,8svh,56px)] leading-[0.8]">{title}</h1>

          <button
            type="button"
            onClick={() => run(() => signInWithPopup(auth, googleProvider))}
            disabled={submitting}
            className="btn min-h-[54px] border-[3px] border-ink bg-white text-lg hover:bg-[#fff1b8] disabled:opacity-60"
          >
            Continue with Google
          </button>

          <div className="flex items-center gap-4">
            <span className="h-0.5 flex-1 bg-ink" />
            <span>or use your email</span>
            <span className="h-0.5 flex-1 bg-ink" />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="font-bold">
              Email
            </label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="field h-[50px]"
            />
          </div>
          <div className="flex flex-col gap-1.5">
            <label htmlFor="password" className="font-bold">
              Password
            </label>
            <input
              id="password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="field h-[50px]"
            />
          </div>

          {!isSignup && (
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={submitting}
              className="-my-2 min-h-[44px] self-start font-bold text-cobalt underline"
            >
              Forgot password?
            </button>
          )}

          {notice && (
            <p role="status" className="font-bold text-success">
              {notice}
            </p>
          )}
          {error && (
            <p role="alert" className="font-bold text-danger">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="btn-coin min-h-[54px] text-lg disabled:cursor-wait disabled:bg-mist"
          >
            {submitting ? "Please wait…" : title}
          </button>

          <p className="flex flex-wrap items-center gap-x-2">
            {isSignup ? "Already have an account?" : "New to Klera?"}
            <button
              type="button"
              onClick={() => {
                setIsSignup(!isSignup);
                setError("");
                setNotice("");
              }}
              className="min-h-[44px] font-bold text-cobalt underline"
            >
              {isSignup ? "Log in" : "Sign up"}
            </button>
          </p>
        </form>
      </main>
    </div>
  );
};

export default LoginSignup;
