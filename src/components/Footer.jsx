export default function Footer() {
  return (
    <footer
      className="py-8 text-center"
      style={{
        background:   "#02040f",
        borderTop:    "1px solid rgba(0,247,255,0.06)",
      }}
    >
      <p className="text-xs font-mono" style={{ color: "rgba(255,255,255,0.25)" }}>
        © {new Date().getFullYear()} Azhagarsamy K. Built with React + Tailwind CSS
      </p>
      <p className="text-xs mt-1" style={{ color: "rgba(255,255,255,0.15)" }}>
        Madurai, Tamil Nadu 🇮🇳 · Made with ❤️ + ☕
      </p>

      {/* Social links */}
      <div className="flex justify-center gap-6 mt-4">
        {[
          { label: "GitHub",   href: "https://github.com/azhagar03" },
          { label: "LinkedIn", href: "https://linkedin.com/in/azhagarsamy2001" },
          { label: "Live",     href: "https://bookyourturf.net" },
        ].map((link) => (
          <a
            key={link.label}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="text-xs font-mono transition-colors hover:text-cyan-400"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
