import { useState } from "react";
import { RevealBox, SectionHeader } from "./UI";
import { PROJECTS } from "../data";

const FILTERS = ["all", "fullstack", "frontend"];

// ── Single project card ───────────────────────────────────────────────────────
function ProjectCard({ project, onClick }) {
  const p = project;
  return (
    <div
      className="group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2"
      style={{
        background: "rgba(255,255,255,0.02)",
        border:     "1px solid rgba(255,255,255,0.06)",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow =
          `0 20px 60px ${p.color}22, 0 0 0 1px ${p.color}33`;
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
      }}
      onClick={onClick}
    >
      {/* Card header with emoji */}
      <div
        className="h-60 flex items-center justify-center relative"
        style={{
          background: `radial-gradient(circle at 50% 50%,${p.color}15,transparent 70%)`,
        }}
      >
<img src={p.image} alt={p.title} className="w-full h-full object-fit-contain object-center" />
        {/* Tag badge */}
        <span
          className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold"
          style={{
            background: `${p.color}22`,
            color:      p.color,
            border:     `1px solid ${p.color}44`,
          }}
        >
          {p.tag}
        </span>

        {/* Hover glow overlay */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%,${p.color}10,transparent)` }}
        />
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="text-xl font-black text-white mb-2">{p.title}</h3>
        <p
          className="text-sm mb-4 leading-relaxed"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          {p.desc}
        </p>

        {/* Tech pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          {p.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 rounded-md font-mono"
              style={{
                background: "rgba(255,255,255,0.05)",
                color:      "rgba(255,255,255,0.5)",
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action links */}
        <div className="flex items-center gap-3">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-bold px-4 py-1.5 rounded-full transition-all duration-300 hover:scale-105"
              style={{ background: p.color, color: "#000" }}
            >
              Live ↗
            </a>
          )}
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="text-xs font-bold px-4 py-1.5 rounded-full transition-all duration-300"
            style={{
              border: `1px solid ${p.color}44`,
              color:  p.color,
            }}
          >
            GitHub
          </a>
          <span
            className="ml-auto text-xs py-1.5"
            style={{ color: "rgba(255,255,255,0.3)" }}
          >
            Details →
          </span>
        </div>
      </div>
    </div>
  );
}

// ── Project detail modal ──────────────────────────────────────────────────────
function ProjectModal({ project: p, onClose }) {
  if (!p) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.85)", backdropFilter: "blur(10px)" }}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg rounded-3xl p-8"
        style={{
          background:  "#0a0d1a",
          border:      `1px solid ${p.color}33`,
          boxShadow:   `0 0 80px ${p.color}22`,
          animation:   "modalIn 0.3s cubic-bezier(0.2,0.8,0.2,1) both",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center text-sm transition-colors hover:bg-white/10"
          style={{ color: "rgba(255,255,255,0.5)" }}
        >
          ✕
        </button>

        <div className="text-5xl mb-4">{p.emoji}</div>
        <span
          className="text-xs font-bold px-3 py-1 rounded-full inline-block"
          style={{ background: `${p.color}22`, color: p.color }}
        >
          {p.tag}
        </span>
        <h3 className="text-2xl font-black text-white mt-3 mb-3">{p.title}</h3>
        <p
          className="leading-relaxed mb-5"
          style={{ color: "rgba(255,255,255,0.6)" }}
        >
          {p.desc}
        </p>

        {/* Tech */}
        <div className="flex flex-wrap gap-2 mb-6">
          {p.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-3 py-1 rounded-full font-mono"
              style={{
                background: `${p.color}10`,
                color:      p.color,
                border:     `1px solid ${p.color}30`,
              }}
            >
              {t}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex gap-3">
          {p.live && (
            <a
              href={p.live}
              target="_blank"
              rel="noreferrer"
              className="flex-1 text-center py-3 rounded-xl font-bold text-sm transition-all hover:scale-105"
              style={{
                background: `linear-gradient(135deg,${p.color},${p.color}99)`,
                color: "#000",
              }}
            >
              View Live ↗
            </a>
          )}
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="flex-1 text-center py-3 rounded-xl font-bold text-sm transition-all hover:scale-105"
            style={{
              border: `1px solid ${p.color}40`,
              color:  p.color,
            }}
          >
            View Code
          </a>
        </div>
      </div>

      <style>{`
        @keyframes modalIn {
          from { opacity:0; transform:scale(0.9); }
          to   { opacity:1; transform:scale(1);   }
        }
      `}</style>
    </div>
  );
}

// ── Main Projects section ─────────────────────────────────────────────────────
export default function Projects() {
  const [filter,   setFilter]   = useState("all");
  const [selected, setSelected] = useState(null);

  const filtered =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="projects"
      className="py-28 relative"
      style={{
        background:
          "radial-gradient(ellipse 60% 40% at 50% 100%,#001020,#02040f)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader index="03" label="PROJECTS" title="Selected Work" />

        {/* Filter buttons */}
        <RevealBox delay={100} className="flex flex-wrap gap-3 mb-12">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300"
              style={{
                background: filter === f ? "#00f7ff" : "rgba(0,247,255,0.05)",
                color:      filter === f ? "#000"    : "rgba(0,247,255,0.6)",
                border:     `1px solid ${filter === f ? "#00f7ff" : "rgba(0,247,255,0.15)"}`,
              }}
            >
              {f}
            </button>
          ))}
        </RevealBox>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {filtered.map((p, i) => (
            <RevealBox key={p.id} delay={i * 120}>
              <ProjectCard project={p} onClick={() => setSelected(p)} />
            </RevealBox>
          ))}
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
