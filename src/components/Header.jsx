import { Link, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useAuth } from "../hooks/useAuth";
import { useToast } from "../context/ToastContext";
import { formatNumber } from "../utils/format";
import CoinAmount from "./CoinAmount";

const links = [
  { to: "/", label: "Home" },
  { to: "/#games", label: "Games" },
  { to: "/store", label: "Store" },
  { to: "/#about", label: "About" },
];

const Header = () => {
  const { isLoggedIn, authLoading, coins, walletStatus } = useAuth();
  const { pathname, hash } = useLocation();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const here = pathname.startsWith("/games/") ? "/#games" : pathname + hash;
  const coinText = walletStatus === "ready" ? formatNumber(coins) : "–";

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error during logout:", error);
      showToast("Failed to log out. Please try again.", "error");
    }
  };

  return (
    <header
      className={`relative z-10 text-white ${
        pathname.startsWith("/games/") ? "bg-navy" : "bg-cobalt"
      }`}
    >
      <div className="page flex flex-wrap items-center justify-between gap-x-3 py-2 lg:gap-x-8 lg:py-2.5">
        <Link to="/" className="flex min-h-[44px] items-center">
          <img
            src="/art/logo.png"
            alt="Klera home"
            width="138"
            height="26"
            className="h-[26px] w-[138px]"
          />
        </Link>

        <nav aria-label="Main" className="order-3 w-full lg:order-none lg:w-auto">
          <ul className="flex gap-7">
            {links.map(({ to, label }) => (
              <li key={to}>
                <Link
                  to={to}
                  aria-current={here === to ? "page" : undefined}
                  className={`flex min-h-[44px] items-center border-b-4 pt-1 font-medium ${
                    here === to
                      ? "border-coin"
                      : "border-transparent hover:border-white"
                  }`}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex min-h-[44px] items-center gap-3 lg:gap-5">
          {!authLoading && isLoggedIn && (
            <>
              <Link
                to="/store"
                aria-label={`${coinText} coins, open the store`}
                className="flex min-h-[44px] items-center bg-ink px-2.5 text-coin lg:px-3.5"
              >
                <CoinAmount className="text-[26px]">{coinText}</CoinAmount>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="min-h-[44px] font-medium hover:underline"
              >
                Log out
              </button>
            </>
          )}
          {!authLoading && !isLoggedIn && (
            <Link
              to="/login"
              className="flex min-h-[44px] items-center bg-coin px-5 font-bold text-ink hover:bg-[#ffd95c]"
            >
              Log in
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
