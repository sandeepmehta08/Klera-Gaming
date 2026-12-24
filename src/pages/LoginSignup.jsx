import { useState } from "react";
import { auth, googleProvider, db } from "../firebase/firebaseConfig";
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
} from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { useToast } from "../context/ToastContext";
import { validateEmail, validatePassword } from "../utils/validation";

const LoginSignup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();
  const { showToast } = useToast();

  const saveUserData = async (user) => {
    const userRef = doc(db, "user", user.uid);
    await setDoc(
      userRef,
      {
        name: user.displayName || "Anonymous",
        email: user.email,
        coins: 100,
      },
      { merge: true }
    );
  };

  const runAuthAction = async (fn) => {
    setSubmitting(true);
    try {
      await fn();
      navigate("/");
    } catch (error) {
      console.error(error.message);
      showToast(error.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  const validateCredentials = () => {
    const emailError = validateEmail(email);
    if (emailError) {
      showToast(emailError, "error");
      return false;
    }
    const passwordError = validatePassword(password);
    if (passwordError) {
      showToast(passwordError, "error");
      return false;
    }
    return true;
  };

  const handleSignup = () => {
    if (!validateCredentials()) return;
    runAuthAction(async () => {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await saveUserData(userCredential.user);
      showToast("Signup successful!", "success");
    });
  };

  const handleLogin = () => {
    if (!validateCredentials()) return;
    runAuthAction(async () => {
      await signInWithEmailAndPassword(auth, email, password);
      showToast("Login successful!", "success");
    });
  };

  const handleGoogleLogin = () => {
    runAuthAction(async () => {
      const result = await signInWithPopup(auth, googleProvider);
      await saveUserData(result.user);
      showToast("Google login successful!", "success");
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login / Signup</h2>
        <label htmlFor="email" className="sr-only">
          Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 p-2 rounded text-black"
        />
        <label htmlFor="password" className="sr-only">
          Password
        </label>
        <input
          id="password"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-6 p-2 rounded text-black"
        />
        <button
          onClick={handleLogin}
          disabled={submitting}
          className="w-full bg-blue-500 text-white py-2 rounded mb-4 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? "Please wait..." : "Login"}
        </button>
        <button
          onClick={handleSignup}
          disabled={submitting}
          className="w-full bg-green-500 text-white py-2 rounded mb-4 hover:bg-green-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? "Please wait..." : "Signup"}
        </button>
        <button
          onClick={handleGoogleLogin}
          disabled={submitting}
          className="w-full bg-red-500 text-white py-2 rounded hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {submitting ? "Please wait..." : "Sign in with Google"}
        </button>
      </div>
    </div>
  );
};

export default LoginSignup;
