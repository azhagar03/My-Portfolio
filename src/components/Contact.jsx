import { useState } from "react";
import { RevealBox, SectionHeader } from "./UI";
import { CONTACT_INFO } from "../data";

// ── Contact info card ─────────────────────────────────────────────────────────
function ContactCard({ item }) {
  return (
    <div
      className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 hover:scale-[1.02]"
      style={{
        background: "rgba(255,255,255,0.02)",
        border:     "1px solid rgba(255,255,255,0.06)",
      }}
    >
      <span className="text-2xl w-10 text-center">{item.icon}</span>
      <div>
        <p
          className="text-xs font-mono mb-0.5"
          style={{ color: "rgba(255,255,255,0.35)" }}
        >
          {item.label}
        </p>
        {item.href ? (
          <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold transition-colors hover:text-cyan-300"
            style={{ color: "#00f7ff" }}
          >
            {item.value}
          </a>
        ) : (
          <p className="text-sm font-semibold" style={{ color: "rgba(255,255,255,0.7)" }}>
            {item.value}
          </p>
        )}
      </div>
    </div>
  );
}

// ── Contact form ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm]     = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | sent

  const update = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

const handleSubmit = () => {
  if (!form.name || !form.email || !form.message) return;

  const phoneNumber = "918925232180"; // 91 + your number (no + sign)

  const text = `
New Portfolio Contact 

 Name: ${form.name}
 Email: ${form.email}
 Message: ${form.message}
  `;

  const encodedText = encodeURIComponent(text);

  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedText}`;

  window.open(whatsappURL, "_blank");

  setStatus("sent");
  setForm({ name: "", email: "", message: "" });
};

  const inputStyle = {
    background: "rgba(255,255,255,0.04)",
    border:     "1px solid rgba(255,255,255,0.08)",
    color:      "rgba(255,255,255,0.8)",
  };

  return (
    <div
      className="p-6 rounded-2xl"
      style={{
        background: "rgba(255,255,255,0.02)",
        border:     "1px solid rgba(0,247,255,0.1)",
      }}
    >
      {/* Name */}
      <div className="mb-4">
        <label className="block text-xs font-mono mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
          Name
        </label>
        <input
          type="text"
          value={form.name}
          onChange={update("name")}
          placeholder="Your name"
          className="w-full rounded-xl px-4 py-3 text-sm outline-none"
          style={inputStyle}
        />
      </div>

      {/* Email */}
      <div className="mb-4">
        <label className="block text-xs font-mono mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
          Email
        </label>
        <input
          type="email"
          value={form.email}
          onChange={update("email")}
          placeholder="Your email"
          className="w-full rounded-xl px-4 py-3 text-sm outline-none"
          style={inputStyle}
        />
      </div>

      {/* Message */}
      <div className="mb-5">
        <label className="block text-xs font-mono mb-2" style={{ color: "rgba(255,255,255,0.4)" }}>
          Message
        </label>
        <textarea
          rows={4}
          value={form.message}
          onChange={update("message")}
          placeholder="Your message..."
          className="w-full rounded-xl px-4 py-3 text-sm resize-none outline-none"
          style={inputStyle}
        />
      </div>

      {/* Submit */}
      <button
        onClick={handleSubmit}
        disabled={status === "sending"}
        className="w-full py-3 rounded-xl font-bold text-sm transition-all duration-300 hover:scale-[1.02] disabled:opacity-50"
        style={{
          background:
            status === "sent"
              ? "linear-gradient(135deg,#10b981,#059669)"
              : "linear-gradient(135deg,#00f7ff,#0ea5e9)",
          color:     "#000",
          boxShadow: "0 0 30px rgba(0,247,255,0.2)",
        }}
      >
        {status === "sending"
          ? "⟳ Sending..."
          : status === "sent"
          ? "✓ Message Sent!"
          : "Send Message →"}
      </button>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────
export default function Contact() {
  return (
    <section
      id="contact"
      className="py-28 relative"
      style={{
        background:
          "radial-gradient(ellipse 60% 60% at 50% 0%,#001a33,#02040f)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        {/* Centred heading */}
        <div className="text-center mb-16">
          <RevealBox>
            <p
              className="text-xs font-mono mb-3"
              style={{ color: "#00f7ff", letterSpacing: "0.3em" }}
            >
              05. CONTACT
            </p>
            <h2
              className="text-4xl lg:text-5xl font-black mb-4"
              style={{ color: "white", fontFamily: "'Courier New', monospace" }}
            >
              Let's Build
              <span style={{ color: "#00f7ff" }}> Something</span>
              <br />
              <span style={{ color: "rgba(255,255,255,0.4)" }}>Legendary.</span>
            </h2>
            <p className="max-w-md mx-auto" style={{ color: "rgba(255,255,255,0.5)" }}>
              Whether you have a project or just want to say hello — my inbox is
              always open.
            </p>
          </RevealBox>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <RevealBox delay={100}>
            <div className="space-y-4">
              {CONTACT_INFO.map((item) => (
                <ContactCard key={item.label} item={item} />
              ))}
            </div>
          </RevealBox>

          {/* Form */}
          <RevealBox delay={200}>
            <ContactForm />
          </RevealBox>
        </div>
      </div>
    </section>
  );
}
