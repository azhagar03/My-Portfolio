import Navbar      from "./components/Navbar";
import Hero        from "./components/Hero";
import About       from "./components/About";
import Projects    from "./components/Projects";
import Experience  from "./components/Experience";
import Contact     from "./components/Contact";
import Footer      from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { useActiveSection } from "./hooks";

const SECTIONS = ["Home", "About", "Projects", "Experience", "Contact"];

export default function App() {
  const [active, setActive] = useActiveSection(SECTIONS);

  return (
    <div style={{ background: "#02040f", minHeight: "100vh" }}>
      <Navbar active={active} setActive={setActive} />
      <Hero />
      <About />
      <Projects />
      <Experience />
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
}
