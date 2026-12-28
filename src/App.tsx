import { useCallback, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";
import { CursorGlow, Footer, Loader, Navbar, ScrollProgress } from "./components/Chrome";
import { Hero, Marquee } from "./components/Hero";
import { About, CTA, Journey, Services, Skills } from "./components/Sections";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { CommandPalette } from "./components/CommandPalette";

export default function App() {
  const [palette, setPalette] = useState(false);
  const closePalette = useCallback(() => setPalette(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((p) => !p);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <Loader />
        <ScrollProgress />
        <CursorGlow />
        <Navbar onOpenPalette={() => setPalette(true)} />
        <main>
          <Hero />
          <Marquee />
          <About />
          <Skills />
          <Projects />
          <Services />
          <Journey />
          <CTA />
          <Contact />
        </main>
        <Footer />
        <CommandPalette open={palette} onClose={closePalette} />
      </MotionConfig>
    </ThemeProvider>
  );
}
