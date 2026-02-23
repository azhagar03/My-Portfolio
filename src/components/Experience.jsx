import { RevealBox, SectionHeader } from "./UI";
import { EXPERIENCE } from "../data";

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative" style={{ background: "#02040f" }}>
      <div className="max-w-5xl mx-auto px-6">
        <SectionHeader index="04" label="EXPERIENCE" title="Professional Experience" />

        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(to bottom,#00f7ff,#7c3aed,transparent)",
            }}
          />

          <div className="space-y-12">
            {EXPERIENCE.map((exp, i) => (
              <RevealBox key={i} delay={i * 150} className="pl-16 relative">
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-2 w-5 h-5 rounded-full flex items-center justify-center"
                  style={{
                    background: "#02040f",
                    border:     "2px solid #00f7ff",
                    boxShadow:  "0 0 12px rgba(0,247,255,0.5)",
                  }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ background: "#00f7ff" }}
                  />
                </div>

                {/* Card */}
                <div
                  className="p-6 rounded-2xl transition-all duration-300 hover:border-cyan-400/20"
                  style={{
                    background: "rgba(255,255,255,0.02)",
                    border:     "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {/* Header row */}
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-black text-white">{exp.role}</h3>
                      <p className="font-semibold mt-0.5" style={{ color: "#00f7ff" }}>
                        {exp.company}
                      </p>
                    </div>
                    <span
                      className="text-xs font-bold px-3 py-1.5 rounded-full"
                      style={{
                        background:  "rgba(0,247,255,0.08)",
                        border:      "1px solid rgba(0,247,255,0.2)",
                        color:       "#00f7ff",
                        fontFamily:  "'Courier New',monospace",
                        whiteSpace:  "nowrap",
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  {/* Description */}
                  <p
                    className="text-sm leading-relaxed mb-4"
                    style={{ color: "rgba(255,255,255,0.55)" }}
                  >
                    {exp.desc}
                  </p>

                  {/* Tech pills */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2.5 py-1 rounded-md font-mono"
                        style={{
                          background: "rgba(124,58,237,0.1)",
                          color:      "#a78bfa",
                          border:     "1px solid rgba(124,58,237,0.15)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </RevealBox>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
