import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { track } from "../lib/track";

// Desktop-only floating quote bar. GA4 showed desktop visitors never
// converted while mobile ones did (mostly via WhatsApp), so desktop gets a
// quote button and an email link that stay in reach once the visitor scrolls.
// 2026-12-05 fix (Tina-approved): the bar can overlap the bottom-right page
// corner, so it now has a close button (collapses to a capsule), the capsule
// can be dismissed for the session, and the page gets bottom padding equal
// to the bar height while the dock is shown.
type DockMode = "bar" | "capsule" | "hidden";
const STORAGE_KEY = "quoteDockMode";

function readMode(): DockMode {
  try {
    const saved = window.sessionStorage.getItem(STORAGE_KEY);
    if (saved === "capsule" || saved === "hidden") return saved;
  } catch {
    /* storage unavailable: fall through to the default */
  }
  return "bar";
}

export default function QuoteDock() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<DockMode>("bar");

  useEffect(() => {
    setMode(readMode());
  }, []);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Keep the page bottom clear of the fixed dock (desktop only, dock shown).
  // The padding lives in CSS under the same 861px breakpoint as the dock, so
  // resizing across the breakpoint can never leave a stray gap.
  useEffect(() => {
    const active =
      visible && mode !== "hidden" && !pathname.startsWith("/contact");
    document.body.classList.toggle("has-quote-dock", active);
    return () => document.body.classList.remove("has-quote-dock");
  }, [visible, mode, pathname]);

  const changeMode = (next: DockMode) => {
    setMode(next);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the change still applies for this view */
    }
  };

  if (pathname.startsWith("/contact")) return null;

  const productMatch = pathname.match(/^\/products\/([^/]+)/);
  const quoteUrl = productMatch
    ? `/contact/?product=${encodeURIComponent(productMatch[1])}`
    : "/contact/";

  if (mode === "hidden") return null;

  if (mode === "capsule") {
    return (
      <div
        className={`quote-dock-capsule ${visible ? "is-visible" : ""}`}
        aria-hidden={!visible}
      >
        <Link
          to={quoteUrl}
          className="quote-dock-capsule-cta"
          tabIndex={visible ? 0 : -1}
          onClick={() => track("quote_dock_click", { page: pathname })}
        >
          Get a Quote
        </Link>
        <button
          type="button"
          className="quote-dock-close"
          aria-label="Dismiss quote bar for this session"
          tabIndex={visible ? 0 : -1}
          onClick={() => changeMode("hidden")}
        >
          ×
        </button>
      </div>
    );
  }

  return (
    <div
      className={`quote-dock ${visible ? "is-visible" : ""}`}
      aria-hidden={!visible}
    >
      <a
        href="mailto:tina@elapack.com"
        className="quote-dock-email"
        tabIndex={visible ? 0 : -1}
      >
        tina@elapack.com
      </a>
      <Link
        to={quoteUrl}
        className="quote-dock-cta"
        tabIndex={visible ? 0 : -1}
        onClick={() => track("quote_dock_click", { page: pathname })}
      >
        Get a Quote
      </Link>
      <button
        type="button"
        className="quote-dock-close"
        aria-label="Collapse quote bar"
        tabIndex={visible ? 0 : -1}
        onClick={() => changeMode("capsule")}
      >
        ×
      </button>
    </div>
  );
}
