import { useState, useEffect } from "react";

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handler = () => setVisible(window.scrollY > 400);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  if (!visible) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 hover:scale-110"
      style={{
        background: "linear-gradient(135deg,#00f7ff,#0ea5e9)",
        color:      "#000",
        boxShadow:  "0 0 30px rgba(0,247,255,0.4)",
      }}
    >
      ↑
    </button>
  );
}
