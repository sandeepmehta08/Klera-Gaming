import { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Gamegrid from "./components/Gamegrid";
import Footer from "./components/Footer";
import Feedback from "./components/Feedback";
import { ToastProvider } from "./context/ToastContext";

const WalletPage = lazy(() => import("./pages/Walletpage"));
const LoginSignup = lazy(() => import("./pages/LoginSignup"));
const Pacman = lazy(() => import("./games/Pacman"));
const Takken = lazy(() => import("./games/Takken"));
const SuperMario = lazy(() => import("./games/SuperMario"));
const Sonic = lazy(() => import("./games/Sonic"));
const TopGear = lazy(() => import("./games/TopGear"));
const PongGame = lazy(() => import("./games/PongGame"));

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="h-10 w-10 border-4 border-gray-600 border-t-yellow-400 rounded-full animate-spin" />
    </div>
  );
}

function App() {
  return (
    <ToastProvider>
      <Router>
        <Header />
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route
              path="/"
              element={
                <>
                  <Hero />
                  <Gamegrid />
                  <Feedback />
                  <Footer />
                </>
              }
            />
            <Route path="/store" element={<WalletPage />} />
            <Route path="/login" element={<LoginSignup />} />
            <Route path="/games/pacman" element={<Pacman />} />
            <Route path="/games/supermario" element={<SuperMario />} />
            <Route path="/games/takken" element={<Takken />} />
            <Route path="/games/sonic" element={<Sonic />} />
            <Route path="/games/topgear" element={<TopGear />} />
            <Route path="/games/ponggame" element={<PongGame />} />
          </Routes>
        </Suspense>
      </Router>
    </ToastProvider>
  );
}

export default App;
