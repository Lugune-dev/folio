import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { navLinks, profile, projects } from "../data/portfolio";
import { useTheme } from "../context/ThemeContext";
import { useScrollLock } from "../hooks";
import { Icon, scrollToId } from "./ui";

type Command = { id: string; label: string; hint: string; run: () => void };

/** Ctrl/⌘ + K command palette with fuzzy filtering and keyboard navigation. */
export function CommandPalette({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { toggle } = useTheme();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  useScrollLock(open);

  const commands = useMemo<Command[]>(
    () => [
      { id: "home", label: "Go to top", hint: "Navigate", run: () => scrollToId("home") },
      ...navLinks.map((l) => ({ id: l.id, label: `Go to ${l.label}`, hint: "Navigate", run: () => scrollToId(l.id) })),
      ...projects.filter((p) => p.url).map((p) => ({ id: `open-${p.id}`, label: `Open ${p.title}`, hint: "Live site", run: () => window.open(p.url, "_blank", "noopener") })),
      { id: "theme", label: "Toggle dark / light theme", hint: "Appearance", run: toggle },
      { id: "email", label: "Send me an email", hint: profile.email, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: "github", label: "View GitHub profile", hint: "Social", run: () => window.open(profile.github, "_blank", "noopener") },
    ],
    [toggle],
  );

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    if (!q) return commands;
    return commands.filter((c) => q.split(/\s+/).every((w) => (c.label + " " + c.hint).toLowerCase().includes(w)));
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      setQuery("");
      setCursor(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);
  useEffect(() => setCursor(0), [query]);

  const run = (c?: Command) => {
    if (!c) return;
    onClose();
    setTimeout(c.run, 120);
  };

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setCursor((c) => Math.min(c + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setCursor((c) => Math.max(c - 1, 0));
    } else if (e.key === "Enter") run(results[cursor]);
    else if (e.key === "Escape") onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="modal-backdrop palette-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div
            className="palette"
            role="dialog"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="palette-input">
              <Icon name="search" />
              <input ref={inputRef} value={query} onChange={(e) => setQuery(e.target.value)} onKeyDown={onKey} placeholder="Type a command or search…" />
              <kbd>Esc</kbd>
            </div>
            <ul className="palette-list">
              {results.length === 0 && <li className="palette-empty">No results for “{query}”</li>}
              {results.map((c, i) => (
                <li key={c.id}>
                  <button className={i === cursor ? "on" : ""} onMouseEnter={() => setCursor(i)} onClick={() => run(c)}>
                    {i === cursor && <motion.span layoutId="palette-hl" className="palette-hl" transition={{ type: "spring", stiffness: 500, damping: 35 }} />}
                    <span>{c.label}</span>
                    <small>{c.hint}</small>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
