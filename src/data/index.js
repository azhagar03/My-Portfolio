// ── All static data for the portfolio ────────────────────────────────────────
import bookYourTurfImg from "../assets/BookyourTurf Img.jpeg";
import visionCorpImg from "../assets/visioncorp Img.jpeg";
import BuyByBestImg from "../assets/BuyByBest Img.jpeg";
import reconnectify from "../assets/Reconnectify.jpeg";


export const SKILLS = [
  "React","Node.js","TypeScript","MongoDB","Express","JavaScript",
  "Tailwind CSS","Firebase","Git","HTML","CSS","REST API","GenAI",
  "React","Node.js","TypeScript","MongoDB","Express","JavaScript",
  "Tailwind CSS","Firebase","Git","HTML","CSS","REST API","GenAI",
];

export const TECH_STACK = [
  "React","TypeScript","Node.js","MongoDB",
  "Express","Firebase","Tailwind CSS","JavaScript",
  "Git","REST API",
];

export const PROJECTS = [
  {
    id: 1,
    title: "BookYourTurf",
    category: "fullstack",
    tag: "Full-Stack",
    image: bookYourTurfImg,
    desc: "Real-time turf slot booking platform with Google Login, slot management, reports & multi-role access.",
    tech: ["React","TypeScript","Firebase","Google OAuth"],
    live: "https://bookyourturf.net",
    github: "https://github.com/azhagar03",
    color: "#00f7ff",
  },
  {
    id: 2,
    title: "VisionCorp Infotech",
    category: "frontend",
    tag: "Corporate",
    image: visionCorpImg,
    desc: "Dynamic corporate website with gallery, services & development portfolio showcasing company capabilities.",
    tech: ["React","Node.js","MongoDB","Express"],
    live: "https://visioncorpinfotech.com",
    github: "https://github.com/azhagar03/visioncorp-Frontend",
    color: "#7c3aed",
  },
  {
    id: 3,
    title: "BuyByBest",
    category: "fullstack",
    tag: "E-Commerce",
    image: BuyByBestImg,
    desc: "Amazon-style shopping platform with product listing, cart, order history & full admin panel.",
    tech: ["React","Node.js","Express","MongoDB"],
    live: null,
    github: "https://github.com/azhagar03",
    color: "#f59e0b",
  },
  {
    id: 4,
    title: "Reconnectify",
    category: "fullstack",
    tag: "Social Platform",
    image: reconnectify,
    desc: "Alumni network platform bridging graduates & students — events, posts, gallery & admin management.",
    tech: ["React","Express","MongoDB","Node.js"],
    live: null,
    github: "https://github.com/azhagar03",
    color: "#10b981",
  },
];

export const EXPERIENCE = [
  {
    role: "MERN Full-Stack Developer",
    company: "Gateway Software Solutions",
    period: "2026 – Present",
    desc: "Building production-grade MERN applications. Led development of real-time booking systems, corporate platforms, and e-commerce solutions with modern React architecture.",
    tech: ["React","Node.js","MongoDB","TypeScript"],
  },
  {
    role: "MERN Full-Stack Developer",
    company: "Gateway Software Solutions",
    period: "2026 – Present",
    desc: "Developed responsive UIs using React and Tailwind CSS. Collaborated on API integrations, improved performance, and contributed to 3 shipped products.",
    tech: ["React","JavaScript","Tailwind CSS","REST API"],
  },
    {
    role: "MERN Full-Stack Developer",
    company: "Parnets Software India Pvt Ltd",
    period: "2025 – 2026",
    desc: "Developed responsive UIs using React and Tailwind CSS. Collaborated on API integrations, improved performance, and contributed to 3 shipped products.",
    tech: ["React","Node.js","Express.js","MongoDB","Context API","Tailwind CSS",],
  },
      {
    role: "MERN Full-Stack Developer",
    company: "Meg-World IT Servics",
    period: "2024 – 2025",
    desc: "Developed responsive UIs using React and Bootstrap. Collaborated on API integrations, improved performance, and contributed to 3 shipped products.",
    tech: ["React","Node.js","Express.js","MongoDB","REST API","Bootstrap",],
  },
];

export const CONTACT_INFO = [
  { icon: "✉️", label: "Email",    value: "azhagarsamy663@gmail.com",      href: "mailto:azhagarsamy663@gmail.com" },
  { icon: "💼", label: "LinkedIn", value: "in/azhagarsamy2001",             href: "https://linkedin.com/in/azhagarsamy2001" },
  { icon: "🐙", label: "GitHub",   value: "github.com/azhagar03",          href: "https://github.com/azhagar03" },
  { icon: "🌐", label: "Live",     value: "bookyourturf.net",              href: "https://bookyourturf.net" },
  { icon: "📍", label: "Location", value: "Madurai, Tamil Nadu 🇮🇳",        href: null },
];
