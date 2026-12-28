(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const root = document.documentElement;

  /* Loader */
  window.addEventListener("load", () => setTimeout(() => $("#loader").classList.add("done"), 350));
  setTimeout(() => $("#loader").classList.add("done"), 2500); // fallback

  /* Theme (remember choice, default to system) */
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch {} },
  };
  const saved = store.get("theme");
  root.dataset.theme = saved || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  $("#themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    store.set("theme", root.dataset.theme);
  });

  /* Mobile menu */
  const burger = $("#burger"), links = $("#navLinks");
  burger.addEventListener("click", () => { burger.classList.toggle("open"); links.classList.toggle("open"); });
  $$("a", links).forEach((a) => a.addEventListener("click", () => { burger.classList.remove("open"); links.classList.remove("open"); }));

  /* Scroll: nav state, progress bar, active link */
  const nav = $("#nav"), bar = $("#progress");
  const sections = $$("main section[id]");
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle("scrolled", y > 30);
    const h = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (h > 0 ? (y / h) * 100 : 0) + "%";
    let current = "";
    sections.forEach((s) => { if (y >= s.offsetTop - 160) current = s.id; });
    $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Typing effect */
  const roles = ["Web Developer", "Software Developer", "Mobile App Developer", "Full‑Stack Engineer", "Problem Solver"];
  const typed = $("#typed");
  let r = 0, i = 0, del = false;
  (function type() {
    const word = roles[r];
    typed.textContent = word.slice(0, i);
    if (!del && i < word.length) i++;
    else if (del && i > 0) i--;
    else if (!del) { del = true; return setTimeout(type, 1600); }
    else { del = false; r = (r + 1) % roles.length; }
    setTimeout(type, del ? 45 : 90);
  })();

  /* Reveal on scroll + counters + skill bars */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      $$(".num", e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });
  $$(".reveal").forEach((el) => io.observe(el));

  function countUp(el) {
    const end = +el.dataset.count, dur = 1600, t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  const panelsWrap = $(".skill-panels");
  const fillBars = () => { const p = $(".panel.active"); requestAnimationFrame(() => p.classList.add("in")); };
  new IntersectionObserver((en, o) => { if (en[0].isIntersecting) { fillBars(); o.disconnect(); } }, { threshold: 0.3 }).observe(panelsWrap);

  /* Skill tabs */
  $$(".tab").forEach((t) => t.addEventListener("click", () => {
    $$(".tab").forEach((x) => x.classList.toggle("active", x === t));
    $$(".panel").forEach((p) => { p.classList.remove("active", "in"); if (p.dataset.panel === t.dataset.tab) p.classList.add("active"); });
    fillBars();
  }));

  /* Project filters */
  $$(".filter").forEach((f) => f.addEventListener("click", () => {
    $$(".filter").forEach((x) => x.classList.toggle("active", x === f));
    const v = f.dataset.filter;
    $$(".project, .mini").forEach((card) => {
      const show = v === "all" || card.dataset.cat.split(" ").includes(v);
      card.classList.toggle("is-hidden", !show);
      if (show) card.classList.add("visible");
    });
  }));

  /* Fine-pointer effects: cursor glow, tilt, magnetic buttons, service spotlight */
  if (matchMedia("(hover: hover) and (pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glow = $("#glow");
    addEventListener("mousemove", (e) => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; });

    $$(".tilt").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const b = el.getBoundingClientRect();
        const x = (e.clientX - b.left) / b.width - 0.5, y = (e.clientY - b.top) / b.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });

    $$(".magnetic").forEach((el) => {
      el.addEventListener("mousemove", (e) => {
        const b = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - b.left - b.width / 2) * 0.2}px, ${(e.clientY - b.top - b.height / 2) * 0.3}px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });

    $$(".service").forEach((el) => el.addEventListener("mousemove", (e) => {
      const b = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - b.left + "px");
      el.style.setProperty("--my", e.clientY - b.top + "px");
    }));
  }

  /* Contact form → opens WhatsApp or the visitor's email client */
  $("#contactForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target, note = $("#formNote");
    let ok = true;
    ["name", "email", "message"].forEach((n) => {
      const el = f[n];
      const bad = !el.value.trim() || (n === "email" && !/^\S+@\S+\.\S+$/.test(el.value));
      el.parentElement.classList.toggle("error", bad);
      if (bad) ok = false;
    });
    if (!ok) { note.style.color = "#ef4444"; note.textContent = "Please fill in your name, a valid email and a message."; return; }
    const subject = f.subject.value.trim() || `Project enquiry from ${f.name.value.trim()}`;
    const body = `${f.message.value.trim()}\n\n— ${f.name.value.trim()} (${f.email.value.trim()})`;
    const byEmail = e.submitter && e.submitter.value === "email";
    if (!byEmail) window.open(`https://wa.me/255699553332?text=${encodeURIComponent(`*${subject}*\n\n${body}`)}`, "_blank", "noopener");
    else location.href = `mailto:luguneshadrack@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.style.color = ""; note.textContent = `Opening ${byEmail ? "your email app" : "WhatsApp"}. Press send there to finish.`;
  });

  $("#year").textContent = new Date().getFullYear();
})();
