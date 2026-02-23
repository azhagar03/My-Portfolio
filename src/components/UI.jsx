import { useScrollReveal } from "../hooks";

// Wraps any element with a scroll-triggered fade-in-up animation
export function RevealBox({ children, delay = 0, className = "" }) {
  const [ref, visible] = useScrollReveal();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700
        ${visible
          ? "opacity-100 translate-y-0 blur-none"
          : "opacity-0 translate-y-8 blur-sm"}
        ${className}`}
    >
      {children}
    </div>
  );
}

// Animated pulsing dot used for "available" badges
export function GlowDot({ color = "#00f7ff" }) {
  return (
    <span
      className="inline-block w-2 h-2 rounded-full animate-pulse"
      style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
    />
  );
}

// Section label + title pattern used across every section
export function SectionHeader({ index, label, title, accent = "." }) {
  return (
    <RevealBox className="mb-16">
      <p
        className="text-xs font-mono mb-3"
        style={{ color: "#00f7ff", letterSpacing: "0.3em" }}
      >
        {index}. {label}
      </p>
      <h2
        className="text-4xl lg:text-5xl font-black"
        style={{ color: "white", fontFamily: "'Courier New', monospace" }}
      >
        {title}
        <span style={{ color: "#00f7ff" }}>{accent}</span>
      </h2>
    </RevealBox>
  );
}
