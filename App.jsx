import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { About } from "./components/About";
import { AiVideoSection } from "./components/AiVideoSection";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { HeroSection } from "./components/HeroSection";
import { Navbar } from "./components/Navbar";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import "./styles.css";

function useReveal() {
  useEffect(() => {
    document.documentElement.classList.add("reveal-ready");
    const nodes = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function App() {
  useReveal();

  return (
    <main>
      <div className="background-glow" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <Navbar />
      <HeroSection />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Education />
      <AiVideoSection />
      <Contact />
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
