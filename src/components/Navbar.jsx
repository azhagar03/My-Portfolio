import { useState, useEffect } from "react";

const NAV_LINKS = ["Home", "About", "Projects", "Experience", "Contact"];

export default function Navbar({ active, setActive }) {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  // Add backdrop blur once user scrolls
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setActive(id);
    setMenuOpen(false);
  };

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background:    scrolled ? "rgba(2,4,15,0.85)"         : "transparent",
        backdropFilter: scrolled ? "blur(20px)"                 : "none",
        borderBottom:  scrolled ? "1px solid rgba(0,247,255,0.08)" : "none",
      }}
    >
      {/* ── Desktop bar ─────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <button
          onClick={() => scrollTo("Home")}
          className="font-black text-xl tracking-tight"
          style={{ color: "#00f7ff", fontFamily: "'Courier New', monospace" }}
        >
          AS.K<span className="text-white"></span>
        </button>

        {/* Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm font-medium transition-all duration-300 hover:text-cyan-400 relative group"
              style={{ color: active === link ? "#00f7ff" : "rgba(255,255,255,0.6)" }}
            >
              {link}
              {/* Active underline */}
              <span
                className="absolute -bottom-1 left-0 h-px transition-all duration-300 group-hover:w-full"
                style={{
                  width:      active === link ? "100%" : "0",
                  background: "#00f7ff",
                }}
              />
            </button>
          ))}
        </div>

        {/* CTA */}
        <button
          onClick={() => scrollTo("Contact")}
          className="hidden md:block text-sm font-semibold px-5 py-2 rounded-full transition-all duration-300 hover:scale-105"
          style={{
            background:  "linear-gradient(135deg,#00f7ff22,#7c3aed22)",
            border:      "1px solid rgba(0,247,255,0.3)",
            color:       "#00f7ff",
          }}
        >
          Get In Touch
        </button>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <div className="w-6 space-y-1.5">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="block h-0.5 bg-white transition-all duration-300 origin-center"
                style={{
                  transform:
                    menuOpen && i === 0 ? "rotate(45deg) translate(5px,5px)"  :
                    menuOpen && i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none",
                  opacity: menuOpen && i === 1 ? 0 : 1,
                }}
              />
            ))}
          </div>
        </button>
      </div>

      {/* ── Mobile drawer ───────────────────────────────────── */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 space-y-1"
          style={{
            background:  "rgba(2,4,15,0.97)",
            borderBottom: "1px solid rgba(0,247,255,0.1)",
          }}
        >
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="block w-full text-left text-sm font-medium py-3 transition-colors hover:text-cyan-400"
              style={{ color: active === link ? "#00f7ff" : "rgba(255,255,255,0.7)" }}
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="w-full mt-2 py-3 rounded-full text-sm font-bold transition-all"
            style={{
              background: "linear-gradient(135deg,#00f7ff22,#7c3aed22)",
              border:     "1px solid rgba(0,247,255,0.3)",
              color:      "#00f7ff",
            }}
          >
            Hire Me
          </button>
        </div>
      )}
    </nav>
  );
}
