export const site = {
  name: "Mrityunajy Mishra",
  firstName: "Mrityunajy",
  role: "Flutter Developer",
  roles: ["Flutter Developer", "Full Stack Developer", "UI/UX Designer"],
  company: "Vovrit IT Services",
  experience: "1+ Year",
  email: "mrityunjaymishra177161@gmail.com",
  tagline:
    "I build premium mobile experiences with Flutter and modern web technologies.",
  location: "India",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  twitter: "https://x.com/",
  resume: "/resume.pdf",
};

export type Skill = {
  name: string;
  level: number;
  category: string;
  blurb: string;
  color: string;
};

export const skills: Skill[] = [
  { name: "Flutter", level: 92, category: "Mobile", blurb: "Pixel-perfect, 60fps cross-platform apps", color: "#22d3ee" },
  { name: "Dart", level: 90, category: "Language", blurb: "Idiomatic, null-safe, testable code", color: "#38bdf8" },
  { name: "Firebase", level: 84, category: "Backend", blurb: "Auth, Firestore, FCM & Cloud Functions", color: "#818cf8" },
  { name: "REST API", level: 86, category: "Integration", blurb: "Clean networking layers & caching", color: "#7dd3fc" },
  { name: "Git", level: 85, category: "Workflow", blurb: "Disciplined branching & clean history", color: "#94a3b8" },
  { name: "GitHub", level: 84, category: "Workflow", blurb: "PR reviews, actions & collaboration", color: "#38bdf8" },
  { name: "Figma", level: 80, category: "Design", blurb: "From wireframe to production handoff", color: "#22d3ee" },
  { name: "UI Design", level: 82, category: "Design", blurb: "Typography, spacing & motion systems", color: "#818cf8" },
  { name: "Responsive Design", level: 88, category: "Design", blurb: "Adaptive layouts for every screen", color: "#7dd3fc" },
  { name: "Performance", level: 87, category: "Engineering", blurb: "Profiling, jank hunting & optimization", color: "#22d3ee" },
];

export type Project = {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  accent: string;
  live: string;
  github: string;
  tag: string;
};

export const projects: Project[] = [
  {
    title: "Aurora Wallet",
    tag: "FinTech",
    description:
      "A premium digital wallet with biometric auth, animated charts and buttery-smooth micro-interactions built entirely in Flutter.",
    tech: ["Flutter", "Dart", "Firebase", "Riverpod"],
    gradient: "from-cyan-500/30 via-blue-600/15 to-transparent",
    accent: "#22d3ee",
    live: "#",
    github: "#",
  },
  {
    title: "Nimbus Health",
    tag: "HealthTech",
    description:
      "Telehealth platform with real-time consultations, custom design system and offline-first architecture serving thousands of users.",
    tech: ["Flutter", "REST API", "Bloc", "WebRTC"],
    gradient: "from-indigo-500/30 via-blue-600/15 to-transparent",
    accent: "#818cf8",
    live: "#",
    github: "#",
  },
  {
    title: "Orbit Commerce",
    tag: "E-Commerce",
    description:
      "Full-stack shopping experience with hero-level product animations, payment integration and an admin dashboard.",
    tech: ["Flutter", "Node.js", "Stripe", "Firebase"],
    gradient: "from-sky-500/30 via-cyan-600/15 to-transparent",
    accent: "#38bdf8",
    live: "#",
    github: "#",
  },
  {
    title: "Pulse Fitness",
    tag: "Lifestyle",
    description:
      "Workout tracking app with fluid gesture-driven UI, animated progress rings and Apple Health / Google Fit sync.",
    tech: ["Flutter", "Dart", "HealthKit", "SQLite"],
    gradient: "from-blue-500/30 via-slate-500/15 to-transparent",
    accent: "#7dd3fc",
    live: "#",
    github: "#",
  },
];

export const techStack: { name: string; group: string }[] = [
  { name: "Flutter", group: "Core" },
  { name: "Dart", group: "Core" },
  { name: "Firebase", group: "Backend" },
  { name: "Node.js", group: "Backend" },
  { name: "REST API", group: "Backend" },
  { name: "Riverpod", group: "State" },
  { name: "Bloc", group: "State" },
  { name: "Provider", group: "State" },
  { name: "Figma", group: "Design" },
  { name: "Adobe XD", group: "Design" },
  { name: "Git", group: "Tools" },
  { name: "GitHub", group: "Tools" },
  { name: "VS Code", group: "Tools" },
  { name: "Android Studio", group: "Tools" },
  { name: "Xcode", group: "Tools" },
  { name: "Postman", group: "Tools" },
];

export type Service = {
  title: string;
  description: string;
  points: string[];
  color: string;
  gradient: string;
};

export const services: Service[] = [
  {
    color: "#22d3ee",
    gradient: "from-cyan-500/20 to-blue-600/10",
    title: "Flutter App Development",
    description:
      "End-to-end mobile apps for iOS and Android from a single codebase — architected for scale, tested, and shipped to the stores.",
    points: ["Cross-platform", "Store deployment", "CI/CD"],
  },
  {
    color: "#818cf8",
    gradient: "from-indigo-500/20 to-blue-600/10",
    title: "UI/UX Design",
    description:
      "Interfaces that feel inevitable. Design systems, prototypes and motion specs crafted in Figma with production in mind.",
    points: ["Design systems", "Prototyping", "Motion design"],
  },
  {
    color: "#38bdf8",
    gradient: "from-sky-500/20 to-cyan-600/10",
    title: "Full Stack Solutions",
    description:
      "APIs, dashboards and cloud infrastructure that power your product — Firebase, Node.js and modern web technologies.",
    points: ["REST APIs", "Firebase", "Web apps"],
  },
  {
    color: "#7dd3fc",
    gradient: "from-blue-500/20 to-slate-600/10",
    title: "Performance Optimization",
    description:
      "Profiling, jank elimination and startup-time tuning. I make existing apps feel dramatically faster.",
    points: ["60 FPS", "Bundle size", "Startup time"],
  },
];

export const philosophy = [
  {
    title: "Clarity over decoration",
    body: "Every element earns its place. If it doesn't guide the user or communicate state, it doesn't ship.",
  },
  {
    title: "Motion with intention",
    body: "Animation is choreography, not garnish. It explains hierarchy, continuity and cause-and-effect.",
  },
  {
    title: "Performance is design",
    body: "A dropped frame is a design flaw. Speed is the most underrated feature of premium software.",
  },
  {
    title: "Details compound",
    body: "Easing curves, optical alignment, haptics — the invisible 5% is what separates good from unforgettable.",
  },
];

export const timeline = [
  {
    year: "2024",
    title: "The Spark",
    body: "Fell in love with Flutter's declarative UI and hot reload. Built my first apps and never looked back.",
  },
  {
    year: "2024",
    title: "Design Awakening",
    body: "Dove deep into UI/UX — Figma, typography, spacing systems and the psychology of interfaces.",
  },
  {
    year: "2025",
    title: "Joined Vovrit IT Services",
    body: "Started as a Flutter Developer, shipping production apps and owning features end-to-end.",
  },
  {
    year: "2026",
    title: "Full Stack & Beyond",
    body: "Expanding into full-stack development and leading UI quality — building products that feel world-class.",
  },
];

export const testimonials = [
  {
    quote:
      "Mrityunajy has an eye for detail that you rarely see. Every screen he ships feels considered, polished and fast.",
    name: "Placeholder Client",
    role: "Product Manager",
  },
  {
    quote:
      "He treats performance and design as one discipline. Our app went from functional to genuinely delightful.",
    name: "Placeholder Client",
    role: "Startup Founder",
  },
  {
    quote:
      "Rare combination of engineering rigor and design taste. Communicates clearly and delivers ahead of schedule.",
    name: "Placeholder Client",
    role: "Tech Lead",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Game", href: "#game" },
  { label: "Contact", href: "#contact" },
];
