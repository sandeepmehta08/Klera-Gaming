import { Suspense, lazy } from "react";
import {
  BrowserRouter as Router,
  Navigate,
  Outlet,
  Route,
  Routes,
} from "react-router-dom";
import Feedback from "./components/Feedback";
import Footer from "./components/Footer";
import Gamegrid from "./components/Gamegrid";
import Header from "./components/Header";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import ScrollManager from "./components/ScrollManager";
import { AuthProvider } from "./context/AuthContext";
import { ToastProvider } from "./context/ToastContext";
import { games } from "./data/games";
import GameGate from "./games/GameGate";

const WalletPage = lazy(() => import("./pages/Walletpage"));
const LoginSignup = lazy(() => import("./pages/LoginSignup"));
const Pacman = lazy(() => import("./games/Pacman"));
const Tekken = lazy(() => import("./games/Tekken"));
const SuperMario = lazy(() => import("./games/SuperMario"));
const Sonic = lazy(() => import("./games/Sonic"));
const TopGear = lazy(() => import("./games/TopGear"));
const PongGame = lazy(() => import("./games/PongGame"));

const GAME_PAGES = {
  supermario: SuperMario,
  tekken: Tekken,
  pacman: Pacman,
  sonic: Sonic,
  topgear: TopGear,
  pong: PongGame,
};

const PageLoader = () => (
  <div
    role="status"
    className="flex flex-1 items-center justify-center bg-cobalt font-display text-5xl text-white"
  >
    Loading…
  </div>
);

const Layout = () => (
  <div className="flex min-h-svh flex-col overflow-x-clip">
    <Header />
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
    <Footer />
  </div>
);

/** Three screens to scroll through, each one window tall. */
const HomePage = () => (
  <main>
    <Hero />
    <Gamegrid />
    <div id="about" className="flex min-h-[calc(100svh-44px)] flex-col">
      <HowItWorks />
      <Feedback />
    </div>
  </main>
);

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <Router>
          <ScrollManager />
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/store" element={<WalletPage />} />
              {games.map(({ slug }) => {
                const Game = GAME_PAGES[slug];
                return (
                  <Route
                    key={slug}
                    path={`/games/${slug}`}
                    element={
                      <GameGate key={slug} slug={slug}>
                        <Game />
                      </GameGate>
                    }
                  />
                );
              })}
              {/* Old addresses */}
              <Route path="/games/takken" element={<Navigate to="/games/tekken" replace />} />
              <Route path="/games/ponggame" element={<Navigate to="/games/pong" replace />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
            <Route
              path="/login"
              element={
                <Suspense fallback={<PageLoader />}>
                  <LoginSignup />
                </Suspense>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </ToastProvider>
  );
}

export default App;
