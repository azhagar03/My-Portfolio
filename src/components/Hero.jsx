import { GlowDot } from "./UI";
import { useLocalTime, useTypewriter } from "../hooks";
import ProfileImg from "../assets/profile.jpg";
import resume from "../assets/Azhagarsamy_Full-Stack Developer_Resume.pdf";

const ROLES = [
  "Full-Stack Developer",
  "MERN Stack Engineer",
  "React Specialist",
  "Backend Architect",
];

const STATS = [
  { value: "12+", label: "Repositories" },
  { value: "4",   label: "Live Projects" },
  { value: "1+",  label: "Year Exp."     },
];

export default function Hero() {
  const time  = useLocalTime();
  const typed = useTypewriter(ROLES);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, #001a33 0%, #02040f 60%)",
      }}
    >
      {/* ── Background grid ───────────────────────────────── */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,247,255,0.1) 1px,transparent 1px)," +
            "linear-gradient(90deg,rgba(0,247,255,0.1) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 80% at 50% 50%, black 40%, transparent 100%)",
        }}
      />

      {/* Glow orbs */}
      <div
        className="absolute top-20 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "#00f7ff" }}
      />
      <div
        className="absolute bottom-20 right-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: "#7c3aed" }}
      />

      {/* ── Content ───────────────────────────────────────── */}
<div className="relative w-100 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center py-28">
        {/* Left ── text */}
        <div>
          {/* Available badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6"
            style={{
              background: "rgba(0,247,255,0.08)",
              border:     "1px solid rgba(0,247,255,0.2)",
              color:      "#00f7ff",
              animation:  "fadeInDown 0.8s ease both",
            }}
          >
            <GlowDot /> Available for Opportunities
          </div>

          {/* Name */}
          <h1
            className="text-5xl lg:text-6xl font-black leading-none mb-4"
            style={{
              fontFamily: "'Courier New', monospace",
              animation:  "fadeInUp 0.8s 0.2s ease both",
              opacity:    0,
            }}
          >
            <span style={{ color: "white" }}>Azhagar</span>
            <span style={{ background: "linear-gradient(135deg,#00f7ff,#0ea5e9)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>samy K</span>
            <span style={{ color: "rgba(255,255,255,0.3)" }}>.</span>
          </h1>

          {/* Typewriter */}
          <div
            className="text-xl lg:text-2xl font-mono mb-6 h-8 flex items-center gap-1"
            style={{ animation: "fadeInUp 0.8s 0.4s ease both", opacity: 0 }}
          >
            <span style={{ color: "rgba(255,255,255,0.5)" }}>&gt; </span>
            <span style={{ color: "#00f7ff" }}>{typed}</span>
            <span
              className="inline-block w-0.5 h-6 ml-0.5"
              style={{ background: "#00f7ff", animation: "blink 1s step-end infinite" }}
            />
          </div>

          {/* Bio */}
          <p
            className="text-base leading-relaxed mb-8 max-w-md"
            style={{
              color:     "rgba(255,255,255,0.55)",
              animation: "fadeInUp 0.8s 0.6s ease both",
              opacity:   0,
            }}
          >
            Full-Stack MERN Developer crafting responsive UIs & powerful backends.
            1+ year hands-on experience building real-world products that solve real
            problems.
          </p>

          {/* Buttons */}
          <div
            className="flex flex-wrap gap-4"
            style={{ animation: "fadeInUp 0.8s 0.8s ease both", opacity: 0 }}
          >
          <a
  href={resume}
  download="Azhagar_Samy_Resume.pdf"
  className="px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 inline-block"
  style={{
    background: "linear-gradient(135deg,#00f7ff,#0ea5e9)",
    color: "#000",
    boxShadow: "0 0 30px rgba(0,247,255,0.3)",
  }}
>
  Download CV →
</a>
            <a
              href="https://github.com/azhagar03"
              target="_blank"
              rel="noreferrer"
              className="px-8 py-3 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105"
              style={{
                border:     "1px solid rgba(0,247,255,0.3)",
                color:      "#00f7ff",
                background: "rgba(0,247,255,0.05)",
              }}
            >
              GitHub Profile
            </a>
          </div>

          {/* Stats */}
          <div
            className="flex flex-wrap gap-4 mt-10"
            style={{ animation: "fadeInUp 0.8s 1s ease both", opacity: 0 }}
          >
            {STATS.map((s) => (
              <div
                key={s.label}
                className="px-4 py-2 rounded-xl text-center"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border:     "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <div className="text-xl font-black" style={{ color: "#00f7ff" }}>
                  {s.value}
                </div>
                <div className="text-xs" style={{ color: "rgba(255,255,255,0.4)" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right ── avatar card */}
        <div
          className="flex justify-center"
          style={{ animation: "fadeInRight 1s 0.3s ease both", opacity: 0 }}
        >
          <div
            className="relative w-80 h-90 rounded-3xl overflow-hidden"
            style={{
              background: "linear-gradient(135deg,rgba(0,247,255,0.08),rgba(124,58,237,0.08))",
              border:     "1px solid rgba(0,247,255,0.15)",
              boxShadow:
                "0 0 80px rgba(0,247,255,0.12), inset 0 0 80px rgba(0,247,255,0.02)",
            }}
          >
            <img
              src={ProfileImg}
              alt="Azhagarsamy K"
              className="w-full h-full object-cover"
              style={{ filter: "saturate(1.2) contrast(1.1)" }}
            />
            {/* Overlay info */}
            <div
              className="absolute bottom-0 left-0 right-0 p-4"
              style={{ background: "linear-gradient(transparent,rgba(2,4,15,0.95))" }}
            >
              <p className="font-black text-white text-lg">Azhagarsamy K</p>
              <p className="text-xs flex items-center gap-1.5" style={{ color: "rgba(255,255,255,0.5)" }}>
                <span>📍</span> Madurai, Tamil Nadu 🇮🇳
              </p>
              <p className="text-xs mt-1 flex items-center gap-1.5" style={{ color: "#00f7ff" }}>
                🕐 {time} IST
              </p>
            </div>
            {/* Corner glow */}
            <div
              className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-40 blur-2xl pointer-events-none"
              style={{ background: "#00f7ff" }}
            />
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40 pointer-events-none"
        style={{ animation: "bounce 2s infinite" }}
      >
        <div
          className="w-px h-12"
          style={{ background: "linear-gradient(transparent,#00f7ff)" }}
        />
        <span className="text-xs font-mono" style={{ color: "#00f7ff" }}>
          scroll
        </span>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes fadeInUp    { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeInDown  { from{opacity:0;transform:translateY(-20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes fadeInRight { from{opacity:0;transform:translateX(30px)} to{opacity:1;transform:translateX(0)} }
        @keyframes blink       { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes bounce      { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-8px)} }
      `}</style>
    </section>
  );
}
