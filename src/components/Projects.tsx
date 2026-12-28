import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { projectFilters, projects, type Category, type Project } from "../data/portfolio";
import { useScrollLock } from "../hooks";
import { Icon, SectionHead, Tilt } from "./ui";

function BrowserFrame({ project }: { project: Project }) {
  return (
    <>
      <div className="browser">
        <i />
        <i />
        <i />
        <span>{project.url ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : project.title.split(" — ")[0]}</span>
      </div>
      <img src={project.image} alt={`${project.title} screenshot`} />
    </>
  );
}

const splitTitle = (title: string) => {
  const [name, tagline = ""] = title.split(" — ");
  return { name, tagline };
};

const stageMotion = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 60 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -60 }),
};

/** Project list on one side, large preview of the selected project on the other. */
function Showcase({ items, onOpen }: { items: Project[]; onOpen: (id: string) => void }) {
  const [[activeId, dir], setActive] = useState<[string, number]>([items[0].id, 1]);
  const railRef = useRef<HTMLDivElement>(null);
  const found = items.findIndex((p) => p.id === activeId);
  const index = found < 0 ? 0 : found;
  const project = items[index];
  const { name, tagline } = splitTitle(project.title);

  const go = (next: number, focus = false) => {
    const i = (next + items.length) % items.length;
    setActive([items[i].id, next < index ? -1 : 1]);
    const rail = railRef.current;
    const tab = rail?.children[i] as HTMLElement | undefined;
    if (!rail || !tab) return;
    if (focus) tab.focus({ preventScroll: true });
    // On small screens the list scrolls sideways: keep the selected project in view.
    rail.scrollTo({ left: tab.offsetLeft - (rail.clientWidth - tab.clientWidth) / 2, behavior: "smooth" });
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const step: Record<string, number> = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: items.length - 1 };
    if (!(e.key in step)) return;
    e.preventDefault();
    go(step[e.key], true);
  };

  // Load the other screenshots early so switching is instant.
  useEffect(() => {
    items.forEach((p) => p.image && (new Image().src = p.image));
  }, [items]);

  return (
    <div className="showcase" style={{ "--p": project.accent ?? "var(--accent)" } as CSSProperties}>
      <div className="rail" ref={railRef} role="tablist" aria-label="Projects" onKeyDown={onKey}>
        {items.map((p, i) => {
          const t = splitTitle(p.title);
          const on = i === index;
          return (
            <button key={p.id} id={`tab-${p.id}`} role="tab" aria-selected={on} aria-controls="project-stage" tabIndex={on ? 0 : -1} className={`rail-item ${on ? "active" : ""}`} onClick={() => go(i)}>
              {on && <motion.span layoutId="rail-pill" className="rail-pill" transition={{ type: "spring", stiffness: 380, damping: 34 }} />}
              <span className="rail-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="rail-text">
                <strong>{t.name}</strong>
                {t.tagline && <small>{t.tagline}</small>}
              </span>
            </button>
          );
        })}
      </div>

      <div className="stage" id="project-stage" role="tabpanel" aria-labelledby={`tab-${project.id}`}>
        <div className="stage-glow" aria-hidden="true" />
        <AnimatePresence mode="wait" custom={dir} initial={false}>
          <motion.article key={project.id} custom={dir} variants={stageMotion} initial="enter" animate="center" exit="exit" transition={{ duration: 0.28, ease: [0.2, 0.8, 0.2, 1] }}>
            <Tilt className="project-shot-wrap" max={4}>
              <button className="project-shot" onClick={() => onOpen(project.id)} aria-label={`Open details for ${project.title}`}>
                <BrowserFrame project={project} />
                <span className="shot-overlay">View case study</span>
              </button>
            </Tilt>
            <div className="stage-info">
              <div>
                <h3>{name}</h3>
                {tagline && <p className="stage-tagline">{tagline}</p>}
                <p className="muted">{project.summary}</p>
              </div>
              <div>
                <ul className="features">
                  {project.features?.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="tags">
                  {project.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>
        </AnimatePresence>
        <div className="stage-bar">
          <div className="project-links">
            {project.url && (
              <a className="btn btn-primary btn-sm" href={project.url} target="_blank" rel="noopener">
                Live Demo <Icon name="external" />
              </a>
            )}
            <button className="btn btn-ghost btn-sm" onClick={() => onOpen(project.id)}>
              Details
            </button>
          </div>
          {items.length > 1 && (
            <div className="stage-nav">
              <button className="icon-btn flip" onClick={() => go(index - 1)} aria-label="Previous project">
                <Icon name="arrow" />
              </button>
              <span className="mono">
                {index + 1} / {items.length}
              </span>
              <button className="icon-btn" onClick={() => go(index + 1)} aria-label="Next project">
                <Icon name="arrow" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  useScrollLock(true);
  useEffect(() => {
    const onKey = (e: globalThis.KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        initial={{ y: 60, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 40, opacity: 0, scale: 0.97 }}
        transition={{ type: "spring", stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="icon-btn modal-close" onClick={onClose} aria-label="Close">
          <Icon name="close" />
        </button>
        <div className="modal-shot">
          <BrowserFrame project={project} />
        </div>
        <div className="modal-body">
          <h3>{project.title}</h3>
          <p className="muted">{project.details ?? project.summary}</p>
          {project.features && (
            <ul className="features">
              {project.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
          <div className="tags">
            {project.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
          {project.url && (
            <a className="btn btn-primary" href={project.url} target="_blank" rel="noopener" style={{ marginTop: 24 }}>
              Visit Live Site <Icon name="external" />
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<"all" | Category>("all");
  const [openId, setOpenId] = useState<string | null>(null);

  const visible = useMemo(() => projects.filter((p) => filter === "all" || p.categories.includes(filter)), [filter]);
  const featured = visible.filter((p) => p.featured);
  const minis = visible.filter((p) => !p.featured);
  const open = projects.find((p) => p.id === openId);

  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHead eyebrow="03 — Selected work" title="Featured" accent="projects" sub="Platforms and products built for real organisations, schools, farmers and small businesses." />

        <div className="filters">
          <div className="seg">
            {projectFilters.map((f) => (
              <button key={f.id} className={`filter ${filter === f.id ? "active" : ""}`} onClick={() => setFilter(f.id)}>
                {filter === f.id && <motion.span layoutId="filter-pill" className="tab-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span>{f.label}</span>
              </button>
            ))}
          </div>
        </div>

        <LayoutGroup>
          {featured.length > 0 && <Showcase items={featured} onOpen={setOpenId} />}

          <motion.div layout className="mini-grid">
            <AnimatePresence mode="popLayout">
              {minis.map((p, i) => (
                <motion.article
                  layout
                  key={p.id}
                  className="mini"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  whileHover={{ y: -6 }}
                >
                  <div className="mini-ico">{p.icon}</div>
                  <h4>{p.title}</h4>
                  <p>{p.summary}</p>
                  <div className="tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <AnimatePresence>{open && <ProjectModal key={open.id} project={open} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </section>
  );
}
