export const site = {
  name: "Mrityunjay Mishra",
  firstName: "Mrityunjay",
  role: "Flutter Developer",
  roles: ["Flutter Developer", "Full Stack Developer", "UI/UX Designer"],
  company: "Vovrit IT Services",
  experience: "1+ Year",
  email: "mrityunjaymishra177161@gmail.com",
  tagline:
    "Flutter developer and UI/UX designer building thoughtful mobile applications, from interface design to Firebase and API integration.",
  location: "India",
  // Add the provided PDF to public/resume.pdf, then set this to "/resume.pdf".
  resumeUrl: null as string | null,
};

export type Project = {
  title: string;
  description: string;
  tech: string[];
  tag: string;
};

export const projects: Project[] = [
  {
    title: "Aurora Wallet",
    tag: "FinTech",
    description:
      "A Flutter digital wallet bringing biometric authentication, balance charts, and clear transaction feedback into one experience.",
    tech: ["Flutter", "Dart", "Firebase", "Riverpod"],
  },
  {
    title: "Nimbus Health",
    tag: "HealthTech",
    description:
      "A telehealth platform with real-time consultations, a custom design system, and an offline-first architecture.",
    tech: ["Flutter", "REST API", "Bloc", "WebRTC"],
  },
  {
    title: "Orbit Commerce",
    tag: "E-Commerce",
    description:
      "A full-stack shopping experience connecting product discovery, payment integration, and an admin dashboard.",
    tech: ["Flutter", "Node.js", "Stripe", "Firebase"],
  },
  {
    title: "Pulse Fitness",
    tag: "Lifestyle",
    description:
      "A workout tracker with gesture-driven navigation, progress rings, and Apple Health / Google Fit sync.",
    tech: ["Flutter", "Dart", "HealthKit", "SQLite"],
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
    body: "Responsiveness is part of the interface. I profile, test, and refine so the experience stays useful on real devices.",
  },
  {
    title: "Details compound",
    body: "Alignment, empty states, and useful feedback add up. Small decisions make the whole experience more coherent.",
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
    body: "Expanding into full-stack development and taking on more responsibility for interface quality.",
  },
];
