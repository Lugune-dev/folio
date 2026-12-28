// All portfolio content lives here — edit this file to update the site.

export const profile = {
  name: "Shadrack Jonathan Lugune",
  shortName: "Shadrack",
  initials: "SL",
  roles: ["Web Developer", "Software Developer", "Mobile App Developer", "Full‑Stack Engineer", "Problem Solver"],
  intro:
    "I design and build fast, secure and beautiful digital products — from institutional portals and management systems to cross‑platform mobile apps — for organisations across Tanzania and beyond.",
  photo: "/assets/shadrack-cutout.webp",
  email: "luguneshadrack@gmail.com",
  whatsapp: "255699553332", // international format, digits only
  location: "Tanzania · Remote worldwide",
  github: "https://github.com/Lugune-dev",
  linkedin: "", // add your LinkedIn URL here
  resume: "", // put the PDF in public/ and write "/resume.pdf" here to show the Download Resume button
};

export const navLinks = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "journey", label: "Journey" },
  { id: "contact", label: "Contact" },
] as const;

export const stats = [
  { value: 3, suffix: "+", label: "Years coding" },
  { value: 15, suffix: "+", label: "Projects built" },
  { value: 10, suffix: "+", label: "Technologies" },
  { value: 7, suffix: "", label: "Featured projects" },
];

export type SkillGroup = { id: string; label: string; skills: { name: string; level: number }[] };

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    label: "Frontend",
    skills: [
      { name: "Angular / TypeScript", level: 92 },
      { name: "React", level: 85 },
      { name: "HTML5 / CSS3 / SCSS", level: 95 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "Tailwind / Bootstrap", level: 88 },
      { name: "UI / UX & Responsive Design", level: 85 },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    skills: [
      { name: "Java / Spring Boot", level: 85 },
      { name: "Node.js / Express", level: 85 },
      { name: "Python", level: 78 },
      { name: "PHP / Laravel", level: 75 },
      { name: "PostgreSQL / MySQL", level: 88 },
      { name: "REST APIs, JWT & RBAC", level: 90 },
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    skills: [
      { name: "Android (Java)", level: 78 },
      { name: "React Native", level: 72 },
      { name: "Firebase & Push Notifications", level: 80 },
      { name: "Offline‑first & Local Storage", level: 75 },
    ],
  },
  {
    id: "tools",
    label: "DevOps & Tools",
    skills: [
      { name: "Git & GitHub", level: 92 },
      { name: "Docker", level: 78 },
      { name: "Linux & Bash", level: 85 },
      { name: "Cloud Deploy (Render, AWS)", level: 80 },
      { name: "CI/CD & Testing", level: 72 },
    ],
  },
];

export const techChips = [
  "Angular", "TypeScript", "React", "Spring Boot", "Node.js",
  "PostgreSQL", "MySQL", "Docker", "Git", "Linux", "i18n (EN/SW)",
];

export type Category = "web" | "system" | "mobile";

export type Project = {
  id: string;
  title: string;
  url?: string;
  image?: string;
  accent?: string; // glow colour in the showcase
  icon?: string;
  summary: string;
  details?: string;
  features?: string[];
  tags: string[];
  categories: Category[];
  featured: boolean;
};

export const projects: Project[] = [
  {
    id: "plantdoctor",
    title: "PlantDoctor AI — Crop Disease Diagnosis",
    url: "https://plant-doctor-ai-nu.vercel.app/",
    image: "/assets/plantdoctor.webp",
    accent: "#f5b81c",
    summary:
      "An AI crop doctor for farmers. Photograph a leaf that looks wrong and get the name of the disease, how serious it is and what to do about it, in Kiswahili or English.",
    details:
      "Farmers take or upload a leaf photo and can add a note about the symptoms. A Gemini vision model returns a structured report with the disease, its severity and steps to take: immediate, organic, shop‑bought and preventive. Scans can be saved to a searchable history, and an AI adviser answers follow‑up questions about disease, fertiliser and planting.",
    features: [
      "Leaf photo diagnosis with severity rating",
      "Immediate, organic, chemical & preventive steps",
      "AI adviser chat for follow‑up questions",
      "Searchable scan history; Kiswahili & English",
    ],
    tags: ["React", "TypeScript", "Tailwind CSS", "Node.js / Express", "Gemini AI"],
    categories: ["web", "system"],
    featured: true,
  },
  {
    id: "tphpa",
    title: "TPHPA Internal Authority Portal",
    url: "https://angular-frontend-rb9q.onrender.com/",
    image: "/assets/tphpa.webp",
    accent: "#10b981",
    summary:
      "An internal portal for the Tanzania Plant Health and Pesticides Authority (TPHPA) service directorate. Staff sign in to internal services, read news and announcements, reset passwords and connect with their teams — all from one secure, bilingual hub.",
    details:
      "Built as a single-page Angular application talking to a REST API. The home page features an announcement/communiqué slider, while the navigation exposes news, announcements, password reset and an about section. The interface ships with an English/Kiswahili language switcher and a light/dark theme, and is fully responsive from phones to wide desktop screens.",
    features: [
      "Secure staff authentication & password reset flow",
      "News, announcements & communiqué slider",
      "English / Kiswahili language switcher",
      "Light & dark themes, fully responsive",
    ],
    tags: ["Angular", "TypeScript", "REST API", "i18n", "Render"],
    categories: ["web", "system"],
    featured: true,
  },
  {
    id: "hfst",
    title: "HFST — Hope for Students Tanzania",
    url: "https://hfst-wbms.onrender.com/",
    image: "/assets/hfst.webp",
    accent: "#38bdf8",
    summary:
      "A web‑based management system and public website for an Arusha education NGO that pays school fees, books and uniforms for bright students — handling donations, student aid applications, partner schools, projects and news in one place.",
    details:
      "The public site lets visitors learn about the organisation, browse projects and partner schools, make a donation or apply for student aid. Behind it, staff manage content and applications through a role-based dashboard. It includes a Tanzania Personal Data Protection Act 2022 consent notice, a multilingual UI, a theme switcher and social media integrations.",
    features: [
      "Online donations & student aid application workflow",
      "Schools, projects & news management dashboard",
      "Tanzania PDPA 2022 data‑privacy consent notice",
      "Multilingual UI, theme switcher & social integrations",
    ],
    tags: ["Full‑Stack", "Web App", "Database", "Auth / RBAC", "Render"],
    categories: ["web", "system"],
    featured: true,
  },
  {
    id: "folenichap",
    title: "FoleniChap — Smart Queue & Booking",
    url: "https://frontend-angular-sooty.vercel.app/",
    image: "/assets/folenichap.webp",
    accent: "#00a76f",
    summary:
      "A smart queue and booking platform with mobile money payments for clinics and salons in Tanzania and East Africa. Customers check in by QR code and get WhatsApp alerts, while staff manage the queue from a live dashboard.",
    details:
      "FoleniChap replaces standing in line with digital tickets. Customers book and pay with mobile money through an STK push, check in by QR code and follow their number on a \"now serving\" display. Reception staff call the next ticket, view customer profiles and track the day's figures from one dashboard. The interface comes in Kiswahili and English, with light and dark themes.",
    features: [
      "Live queue dashboard & “now serving” display",
      "M‑Pesa & Mixx payments via STK push",
      "QR check‑in & WhatsApp alerts",
      "Kiswahili / English, light & dark themes",
    ],
    tags: ["Angular", "TypeScript", "PostgreSQL", "Mobile Money", "Vercel"],
    categories: ["web", "system"],
    featured: true,
  },
  {
    id: "smarticents",
    title: "SMARTI CENTS — Financial Literacy Hub",
    url: "https://smart-cent.vercel.app/",
    image: "/assets/smarticents.webp",
    accent: "#d9a441",
    summary:
      "A trilingual website for an Arusha‑based financial literacy and business consultancy that supports youth, students, entrepreneurs and small businesses across Tanzania.",
    details:
      "The site presents the organisation's six service areas, from financial literacy and business consultancy to mentorship and digital innovation, along with its regional coverage, news, events and team. Visitors can send an inquiry, apply to volunteer or partner, and download guides as PDFs. The interface switches between English, Kiswahili and French and has a dark theme.",
    features: [
      "English, Kiswahili & French language switcher",
      "Inquiry form by region & service area",
      "Volunteer, internship & partnership applications",
      "Events, news & downloadable PDF guides",
    ],
    tags: ["Web App", "Responsive UI", "i18n (EN/SW/FR)", "Vercel"],
    categories: ["web"],
    featured: true,
  },
  {
    id: "lipachap",
    title: "LipaChap — WhatsApp Invoicing & Payments",
    url: "", // add the live URL here to show the Live Demo button
    image: "/assets/lipachap.webp",
    accent: "#f5b301",
    summary:
      "A WhatsApp invoicing and debt‑collection platform for small businesses in Tanzania and East Africa. It sends invoices as WhatsApp messages with a PDF, reminds customers around the due date and lets them pay with mobile money in one tap.",
    details:
      "LipaChap helps small businesses get paid without chasing customers by hand. An invoice goes out as a WhatsApp message with its PDF and a payment link, reminders follow before and after the due date, and a receipt is sent automatically once the customer pays with mobile money. The interface comes in Kiswahili, English and French, with light and dark themes.",
    features: [
      "Invoices sent on WhatsApp with PDF attached",
      "Automatic reminders before & after the due date",
      "One‑tap mobile money payment links",
      "Automatic receipts; Kiswahili, English & French UI",
    ],
    tags: ["Angular", "Spring Boot", "PostgreSQL", "WhatsApp", "Mobile Money"],
    categories: ["web", "system"],
    featured: true,
  },
  {
    id: "feewise",
    title: "FeeWise — School Fee Management",
    url: "", // add the live URL here to show the Live Demo button
    image: "/assets/feewise.webp",
    accent: "#2dd4bf",
    summary:
      "Fee management for multi‑campus schools. One place to set fees, issue invoices, accept mobile money, bank and card payments, and see exactly who still owes.",
    details:
      "FeeWise brings billing and collections for every campus into one system. Schools set their fees, issue invoices and record payments from mobile money, bank and card. A collections dashboard shows what has been collected, what is outstanding and the collection rate for the term, and a payment reference that was already recorded is blocked as a duplicate.",
    features: [
      "Fee setup & invoicing across campuses",
      "Mobile money, bank & card payments",
      "Duplicate payment references blocked",
      "Live view of collections & outstanding balances",
    ],
    tags: ["Web App", "Invoicing", "Mobile Money", "Dashboard"],
    categories: ["web", "system"],
    featured: true,
  },
  {
    id: "mobile",
    title: "Cross‑platform Mobile Apps",
    icon: "📱",
    summary: "Android and iOS apps with offline support, push notifications and API sync.",
    tags: ["React Native", "Firebase"],
    categories: ["mobile"],
    featured: false,
  },
  {
    id: "dashboards",
    title: "Admin Dashboards",
    icon: "🗂️",
    summary: "Role‑based admin panels with analytics, reports and data export.",
    tags: ["Angular", "Spring Boot"],
    categories: ["system"],
    featured: false,
  },
  {
    id: "apis",
    title: "REST API Services",
    icon: "🔌",
    summary: "Secure, documented APIs with JWT auth, validation and PostgreSQL.",
    tags: ["Node.js", "PostgreSQL"],
    categories: ["web"],
    featured: false,
  },
];

export const projectFilters: { id: "all" | Category; label: string }[] = [
  { id: "all", label: "All" },
  { id: "web", label: "Web Apps" },
  { id: "system", label: "Management Systems" },
  { id: "mobile", label: "Mobile" },
];

export const services = [
  { icon: "monitor", title: "Web Development", text: "Modern, responsive websites and web apps with Angular or React — fast, accessible and SEO‑friendly." },
  { icon: "code", title: "Software Development", text: "Custom management systems, portals and APIs designed around your workflows, with secure role‑based access." },
  { icon: "phone", title: "Mobile App Development", text: "Android and iOS apps from one codebase with React Native — beautiful UI, smooth performance, store‑ready." },
  { icon: "db", title: "Database & Backend", text: "Robust data models, migrations and optimised queries with PostgreSQL and MySQL." },
  { icon: "shield", title: "Security & Compliance", text: "Authentication, authorisation and data‑protection practices aligned with Tanzania's PDPA 2022." },
  { icon: "cloud", title: "Deployment & Hosting", text: "Docker, CI/CD and cloud deployment so your product stays online, monitored and easy to update." },
] as const;

export const journey = [
  { date: "Jun 2025 — Present", title: "Full‑Stack Developer · TPHPA Internal Authority Portal", text: "Built the Angular front‑end for an internal staff portal: authentication, announcements, news, password reset, bilingual UI and theming." },
  { date: "Jun 2025 — Present", title: "Full‑Stack Developer · Hope for Students Tanzania (HFST)", text: "Delivered a web‑based management system covering donations, student aid applications, schools, projects and content management." },
  { date: "Freelance", title: "Web & Mobile Developer", text: "Designed and shipped websites, dashboards and mobile apps for small businesses and organisations." },
  { date: "2021 — 2024", title: "Bachelor of Information Technology", text: "Institute of Accountancy Arusha (IAA)." },
];

export const marqueeItems = ["Angular", "React", "Node.js", "Spring Boot", "TypeScript", "PostgreSQL", "Docker", "REST APIs"];
