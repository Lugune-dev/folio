import { motion, useScroll, useTransform } from "framer-motion";
import { marqueeItems, profile } from "../data/portfolio";
import { useTypewriter } from "../hooks";
import { Icon, Magnetic, Tilt, stagger, fadeUp } from "./ui";

export function Hero() {
  const typed = useTypewriter(profile.roles);
  const { scrollY } = useScroll();
  const yBlob = useTransform(scrollY, [0, 800], [0, 200]);
  const yPhoto = useTransform(scrollY, [0, 800], [0, -80]);

  return (
    <section className="hero" id="home">
      <div className="hero-bg" aria-hidden="true">
        <motion.div className="blob b1" style={{ y: yBlob }} />
        <motion.div className="blob b2" style={{ y: yBlob }} />
        <div className="grid-lines" />
      </div>

      <div className="container hero-inner">
        <motion.div className="hero-copy" variants={stagger(0.12)} initial="hidden" animate="show">
          <motion.span className="pill" variants={fadeUp}>
            <span className="pulse" />
            Available for freelance &amp; full‑time
          </motion.span>
          <motion.h1 variants={fadeUp}>
            Hi, I'm <span className="grad">{profile.name}</span>
          </motion.h1>
          <motion.p className="typed-line" variants={fadeUp}>
            I'm a <span className="typed">{typed}</span>
            <span className="caret">|</span>
          </motion.p>
          <motion.p className="lead" variants={fadeUp}>
            {profile.intro}
          </motion.p>
          <motion.div className="hero-cta" variants={fadeUp}>
            <Magnetic>
              <a href="#projects" className="btn btn-primary">
                View My Work <Icon name="arrow" />
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="btn btn-ghost">
                Let's Talk
              </a>
            </Magnetic>
            {profile.resume && (
              <Magnetic>
                <a href={profile.resume} className="btn btn-ghost" download>
                  Resume <Icon name="download" />
                </a>
              </Magnetic>
            )}
          </motion.div>
          <motion.div className="socials" variants={fadeUp}>
            <a href={profile.github} target="_blank" rel="noopener" aria-label="GitHub">
              <Icon name="github" />
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noopener" aria-label="LinkedIn">
                <Icon name="linkedin" />
              </a>
            )}
            <a href={`https://wa.me/${profile.whatsapp}`} target="_blank" rel="noopener" aria-label="WhatsApp">
              <Icon name="whatsapp" />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Icon name="mail" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          style={{ y: yPhoto }}
          initial={{ opacity: 0, scale: 0.85, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Tilt className="portrait" max={10}>
            <div className="portrait-card" aria-hidden="true" />
            <div className="portrait-cut">
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} width={840} height={1090} />
            </div>
            <div className="float-card fc1">
              <span className="fc-ico">⚡</span>
              <div>
                <strong>Full‑Stack</strong>
                <small>Web · API · DB</small>
              </div>
            </div>
            <div className="float-card fc2">
              <span className="fc-ico">📱</span>
              <div>
                <strong>Mobile Apps</strong>
                <small>Android · iOS</small>
              </div>
            </div>
            <div className="float-card fc3 mono">&lt;/&gt; clean code</div>
          </Tilt>
        </motion.div>
      </div>

      <a href="#about" className="scroll-hint" aria-label="Scroll down">
        <span />
      </a>
    </section>
  );
}

export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i}>
            {t} <em>✦</em>
          </span>
        ))}
      </div>
    </div>
  );
}
