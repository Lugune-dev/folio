// About, Skills, Services, Journey and CTA sections.
import { useState, type MouseEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { journey, profile, services, skillGroups, stats, techChips } from "../data/portfolio";
import { useCountUp } from "../hooks";
import { Icon, Magnetic, Reveal, SectionHead, fadeUp, stagger } from "./ui";

function Stat({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useCountUp(value);
  return (
    <motion.div className="stat" variants={fadeUp} whileHover={{ y: -6 }}>
      <span className="num">
        <span ref={ref}>0</span>
        {suffix}
      </span>
      <p>{label}</p>
    </motion.div>
  );
}

export function About() {
  return (
    <section className="section" id="about">
      <div className="container about">
        <Reveal className="about-left">
          <span className="eyebrow">01 — About me</span>
          <h2>
            Turning complex requirements into <span className="grad">elegant software.</span>
          </h2>
        </Reveal>
        <Reveal className="about-right" delay={0.1}>
          <p>
            I'm <strong>{profile.name}</strong>, a Tanzanian <strong>web developer, software developer and mobile app developer</strong>. I enjoy
            owning a product end‑to‑end — understanding the people who will use it, designing the data model, building secure APIs and shipping
            polished interfaces that work on every screen.
          </p>
          <p>
            My recent work includes an internal authority portal for a national regulatory body and a welfare &amp; beneficiary management system
            for an education NGO — real platforms with authentication, role‑based access, multilingual content (English &amp; Kiswahili), dark mode
            and data‑protection compliance.
          </p>
          <motion.div className="stats" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true }}>
            {stats.map((s) => (
              <Stat key={s.label} {...s} />
            ))}
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}

export function Skills() {
  const [tab, setTab] = useState(skillGroups[0].id);
  const group = skillGroups.find((g) => g.id === tab)!;

  return (
    <section className="section alt" id="skills">
      <div className="container">
        <SectionHead eyebrow="02 — Expertise" title="Skills &" accent="tech stack" />

        <Reveal className="skill-tabs">
          <div role="tablist" className="seg">
            {skillGroups.map((g) => (
              <button key={g.id} role="tab" aria-selected={tab === g.id} className={`tab ${tab === g.id ? "active" : ""}`} onClick={() => setTab(g.id)}>
                {tab === g.id && <motion.span layoutId="tab-pill" className="tab-pill" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
                <span>{g.label}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="skill-panels">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              className="panel"
              initial="hidden"
              whileInView="show"
              exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
              viewport={{ once: true, margin: "-60px" }}
              variants={stagger(0.06)}
            >
              {group.skills.map((s) => (
                <motion.div key={s.name} className="skill" variants={fadeUp}>
                  <div className="skill-top">
                    <span>{s.name}</span>
                    <span>{s.level}%</span>
                  </div>
                  <div className="bar">
                    <motion.i
                      variants={{ hidden: { width: 0 }, show: { width: `${s.level}%`, transition: { duration: 1.2, ease: [0.2, 0.8, 0.2, 1] } } }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.div className="chips" variants={stagger(0.04)} initial="hidden" whileInView="show" viewport={{ once: true }}>
          {techChips.map((c) => (
            <motion.span key={c} variants={{ hidden: { opacity: 0, scale: 0.6 }, show: { opacity: 1, scale: 1 } }} whileHover={{ y: -4 }}>
              {c}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Services() {
  const spotlight = (e: MouseEvent<HTMLDivElement>) => {
    const b = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - b.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - b.top}px`);
  };
  return (
    <section className="section alt" id="services">
      <div className="container">
        <SectionHead eyebrow="04 — What I do" title="Services I" accent="offer" />
        <motion.div className="services" variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-80px" }}>
          {services.map((s) => (
            <motion.div key={s.title} className="service" variants={fadeUp} whileHover={{ y: -8 }} onMouseMove={spotlight}>
              <div className="s-ico">
                <Icon name={s.icon} />
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export function Journey() {
  return (
    <section className="section" id="journey">
      <div className="container">
        <SectionHead eyebrow="05 — Journey" title="Experience &" accent="growth" />
        <div className="timeline">
          <motion.div
            className="timeline-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: "easeOut" }}
          />
          {journey.map((j, i) => (
            <motion.div
              key={j.title}
              className="t-item"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
            >
              <span className="t-date">{j.date}</span>
              <h3>{j.title}</h3>
              <p>{j.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CTA() {
  return (
    <section className="cta-band">
      <Reveal className="container cta-inner">
        <h2>
          Have a project in mind?
          <br />
          <span className="grad">Let's build it together.</span>
        </h2>
        <Magnetic>
          <a href="#contact" className="btn btn-primary">
            Start a Conversation <Icon name="arrow" />
          </a>
        </Magnetic>
      </Reveal>
    </section>
  );
}
