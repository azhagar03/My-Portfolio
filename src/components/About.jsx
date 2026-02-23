import { RevealBox, SectionHeader } from "./UI";
import { SKILLS, TECH_STACK } from "../data";

const INFO_CARDS = [
  { k: "Location", v: "Madurai, TN 🇮🇳"            },
  { k: "Status",   v: "Open to Work ✅"              },
  { k: "Email",    v: "azhagarsamy663@gmail.com"     },
  { k: "LinkedIn", v: "in/azhagarsamy2001"           },
];

// Colour cycling for tech badges
const BADGE_STYLES = [
  { bg: "rgba(0,247,255,0.08)",   border: "rgba(0,247,255,0.2)",   text: "#00f7ff" },
  { bg: "rgba(124,58,237,0.08)",  border: "rgba(124,58,237,0.2)",  text: "#a78bfa" },
  { bg: "rgba(16,185,129,0.08)",  border: "rgba(16,185,129,0.2)",  text: "#34d399" },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative" style={{ background: "#02040f" }}>
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader index="02" label="ABOUT" title="Who I Am" />

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* ── Left: bio + info cards ─────────────────────── */}
          <RevealBox delay={100}>
            <p
              className="text-lg leading-relaxed mb-6"
              style={{ color: "rgba(255,255,255,0.65)",fontFamily: "'Courier New', monospace",
 }}
            >
              I'm a{" "}
              <span style={{ color: "#00f7ff" }}>Full-Stack MERN Developer</span>{" "}
              based in Madurai, Tamil Nadu 🇮🇳, passionate about building impactful
              digital experiences. I combine clean frontend aesthetics with robust
              backend architecture.
            </p>
            <p
              className="text-lg leading-relaxed mb-8"
              style={{ color: "rgba(255,255,255,0.65)" ,fontFamily: "'Courier New', monospace"}}
            >
              Currently at{" "}
              <span style={{ color: "#00f7ff" ,}}>Gateway Software Solutions</span>
              , I've shipped real-world platforms — from real-time booking systems
              to full e-commerce solutions. My philosophy:{" "}
              <em style={{ color: "white" }}>
                "First, solve the problem. Then, write the code."
              </em>
            </p>

            {/* Info cards */}
            <div className="grid grid-cols-2 gap-4">
              {INFO_CARDS.map((item) => (
                <div
                  key={item.k}
                  className="p-3 rounded-xl"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border:     "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <p
                    className="text-xs mb-1"
                    style={{
                      color:      "rgba(255,255,255,0.35)",
                      fontFamily: "'Courier New',monospace",
                    }}
                  >
                    {item.k}
                  </p>
                  <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.85)" }}>
                    {item.v}
                  </p>
                </div>
              ))}
            </div>
          </RevealBox>

          {/* ── Right: tech stack + marquee ───────────────── */}
          <RevealBox delay={200}>
            <p
              className="text-xs font-mono mb-4"
              style={{ color: "#00f7ff", letterSpacing: "0.2em" }}
            >
              TECH STACK
            </p>

            {/* Badges */}
            <div className="flex flex-wrap gap-3 mb-8">
              {TECH_STACK.map((tech, i) => {
                const style = BADGE_STYLES[i % 3];
                return (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 cursor-default"
                    style={{
                      background: style.bg,
                      border:     `1px solid ${style.border}`,
                      color:      style.text,
                    }}
                  >
                    {tech}
                  </span>
                );
              })}
            </div>

            {/* Scrolling marquee */}
            <div
              className="overflow-hidden rounded-xl py-4"
              style={{
                background: "rgba(0,247,255,0.03)",
                border:     "1px solid rgba(0,247,255,0.08)",
              }}
            >
              <div
                className="flex gap-6 whitespace-nowrap"
                style={{ animation: "marquee 20s linear infinite" }}
              >
                {[...SKILLS, ...SKILLS].map((s, i) => (
                  <span
                    key={i}
                    className="text-sm px-2 flex items-center gap-2"
                    style={{ color: "rgba(255,255,255,0.3)" }}
                  >
                    <span style={{ color: "#00f7ff" }}>⬡</span> {s}
                  </span>
                ))}
              </div>
            </div>
          </RevealBox>
        </div>
      </div>

      <style>{`@keyframes marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }`}</style>
    </section>
  );
}
