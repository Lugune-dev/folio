// Page-level chrome: loader, scroll progress bar, cursor glow, navbar, footer.
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useMotionValue } from "framer-motion";
import { navLinks, profile } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";
import { useFinePointer, useScrollSpy } from "../hooks";
import { Icon } from "./ui";

export function Loader() {
  const [show, setShow] = useState(true);
  useEffect(() => {
    const t = setTimeout(() => setShow(false), 900);
    return () => clearTimeout(t);
  }, []);
  return (
    <AnimatePresence>
      {show && (
        <motion.div className="loader" exit={{ opacity: 0, transition: { duration: 0.6 } }}>
          <motion.span
            className="loader-mark"
            initial={{ scale: 0.6, rotate: -20, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 1.6, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 14 }}
          >
            {profile.initials}
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  return <motion.div className="progress" style={{ scaleX }} />;
}

export function CursorGlow() {
  const fine = useFinePointer();
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 120, damping: 20 });
  const sy = useSpring(y, { stiffness: 120, damping: 20 });
  useEffect(() => {
    if (!fine) return;
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [fine, x, y]);
  if (!fine) return null;
  return <motion.div className="glow" style={{ left: sx, top: sy }} aria-hidden="true" />;
}

const ids = navLinks.map((l) => l.id);

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const { theme, toggle } = useTheme();
  const active = useScrollSpy(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`nav ${scrolled ? "scrolled" : ""}`}>
      <a href="#home" className="brand">
        <span className="brand-mark">{profile.initials}</span>
        <span className="brand-text">
          {profile.shortName}
          <span className="dot">.</span>
        </span>
      </a>

      <nav className={`nav-links ${open ? "open" : ""}`}>
        {navLinks.map((l) => (
          <a key={l.id} href={`#${l.id}`} className={active === l.id ? "active" : ""} onClick={() => setOpen(false)}>
            {active === l.id && <motion.span layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
            <span className="nav-label">{l.label}</span>
          </a>
        ))}
      </nav>

      <div className="nav-actions">
        <button className="kbd-btn hide-sm" onClick={onOpenPalette} aria-label="Open command palette">
          <Icon name="search" /> <kbd>Ctrl K</kbd>
        </button>
        <button className="icon-btn" onClick={toggle} aria-label="Toggle colour theme">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={theme}
              initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.25 }}
              style={{ display: "grid" }}
            >
              <Icon name={theme === "dark" ? "sun" : "moon"} />
            </motion.span>
          </AnimatePresence>
        </button>
        <a href="#contact" className="btn btn-primary btn-sm hide-sm">
          Hire Me
        </a>
        <button className={`icon-btn burger ${open ? "open" : ""}`} onClick={() => setOpen((o) => !o)} aria-label="Toggle menu" aria-expanded={open}>
          <span />
          <span />
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p>
          © {new Date().getFullYear()} {profile.name}. Built with React, TypeScript &amp; Framer Motion.
        </p>
        <motion.a href="#home" className="to-top" aria-label="Back to top" whileHover={{ y: -4 }} whileTap={{ scale: 0.9 }}>
          ↑
        </motion.a>
      </div>
    </footer>
  );
}
