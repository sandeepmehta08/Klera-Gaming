import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { clearPassOutside } from "../services/playPass";

/** Scrolls to #sections, starts pages at the top, and ends a paid play on leaving it. */
const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();

  useEffect(() => clearPassOutside(pathname), [pathname]);

  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1));
    if (target) {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return null;
};

export default ScrollManager;
