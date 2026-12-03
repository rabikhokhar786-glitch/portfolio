import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "Work", path: "/work" },
  { label: "Resume", path: "/resume" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (path: string) => {
    if (path === "/" && location.pathname === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    navigate(path);
  };

  const handleSayHi = () => {
    if (location.pathname === "/") {
      const contactEl = document.getElementById("contact");
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    navigate("/#contact");
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 md:pt-6 px-4 pointer-events-none">
      <nav
        aria-label="Primary Navigation"
        className={`pointer-events-auto inline-flex items-center rounded-full backdrop-blur-md border border-white/10 bg-surface px-2 py-2 transition-shadow duration-300 ${
          isScrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            if (location.pathname === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          aria-label="Home"
          className="group relative w-9 h-9 rounded-full p-[1.5px] transition-transform duration-300 hover:scale-110 shrink-0"
        >
          <span className="absolute inset-0 rounded-full accent-gradient transition-opacity duration-300 group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-full accent-gradient-reverse opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="relative flex h-full w-full items-center justify-center rounded-full bg-bg">
            <span className="font-display italic text-[13px] text-text-primary leading-none">
              JA
            </span>
          </span>
        </Link>

        {/* Divider */}
        <span className="hidden sm:block w-px h-5 bg-stroke mx-1" />

        {/* Nav links */}
        <div className="flex items-center gap-0.5 sm:gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);

            return (
              <button
                key={item.path}
                type="button"
                onClick={() => handleNavClick(item.path)}
                className={`text-xs sm:text-sm rounded-full px-3 sm:px-4 py-1.5 sm:py-2 transition-colors duration-200 ${
                  isActive
                    ? "text-text-primary bg-stroke/50"
                    : "text-muted hover:text-text-primary hover:bg-stroke/50"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Divider */}
        <span className="w-px h-5 bg-stroke mx-1" />

        {/* Say hi button */}
        <button
          type="button"
          onClick={handleSayHi}
          className="group relative inline-flex items-center rounded-full text-xs sm:text-sm text-text-primary transition-transform duration-200 active:scale-95"
        >
          <span
            aria-hidden="true"
            className="absolute rounded-full accent-gradient opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ inset: "-2px" }}
          />
          <span className="relative z-10 inline-flex items-center gap-1.5 bg-surface rounded-full backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2">
            <span>Say hi</span>
            <span className="text-muted group-hover:text-text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200">
              ↗
            </span>
          </span>
        </button>
      </nav>
    </header>
  );
}
