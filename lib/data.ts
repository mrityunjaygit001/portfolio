export const site = {
  name: "Mrityunjay Mishra",
  firstName: "Mrityunjay",
  lastName: "Mishra",
  role: "Flutter Developer",
  roles: ["Flutter Developer", "Full Stack Developer", "UI/UX Designer"],
  company: "Vovrit IT Services",
  experience: "1+ Year",
  email: "mrityunjaymishra177161@gmail.com",
  tagline:
    "Flutter developer and UI/UX designer building thoughtful mobile applications, from interface design to Firebase and API integration.",
  location: "India",
  // public/resume.pdf is currently empty. Once a real PDF is there, set this to "/resume.pdf".
  resumeUrl: null as string | null,
  /**
   * How the hero video behaves once public/media/hero.mp4 exists:
   * "loop"  — plays on its own in the background (works with any clip).
   * "scrub" — moves forward/back as the visitor scrolls, like the EAGLE reference (encode it with the scrub command in the guide).
   */
  heroVideoMode: "loop" as "loop" | "scrub",
};

export type ScreenKind = "wallet" | "health" | "commerce" | "fitness";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  tag: string;
  year: string;
  /** Panel colour for the diagonal stripe. */
  color: string;
  /** Darker shade of the colour, used for text on white so it meets AA contrast. */
  ink: string;
  /** Deep tone for the dark half of the diagonal panel. */
  deep: string;
  screen: ScreenKind;
  stat: { value: string; label: string };
};

export const projects: Project[] = [
  {
    title: "Aurora Wallet",
    tag: "FinTech",
    year: "2025",
    description:
      "A Flutter digital wallet bringing biometric authentication, balance charts, and clear transaction feedback into one experience.",
    tech: ["Flutter", "Dart", "Firebase", "Riverpod"],
    color: "#6246ea",
    ink: "#4a2fd6",
    deep: "#14102b",
    screen: "wallet",
    stat: { value: "2-tap", label: "biometric sign-in" },
  },
  {
    title: "Nimbus Health",
    tag: "HealthTech",
    year: "2025",
    description:
      "A telehealth platform with real-time consultations, a custom design system, and an offline-first architecture.",
    tech: ["Flutter", "REST API", "Bloc", "WebRTC"],
    color: "#0d9488",
    ink: "#0b7068",
    deep: "#06201e",
    screen: "health",
    stat: { value: "Offline", label: "first architecture" },
  },
  {
    title: "Orbit Commerce",
    tag: "E-Commerce",
    year: "2026",
    description:
      "A full-stack shopping experience connecting product discovery, payment integration, and an admin dashboard.",
    tech: ["Flutter", "Node.js", "Stripe", "Firebase"],
    color: "#ea580c",
    ink: "#b43f06",
    deep: "#241008",
    screen: "commerce",
    stat: { value: "End-to-end", label: "app + admin + API" },
  },
  {
    title: "Pulse Fitness",
    tag: "Lifestyle",
    year: "2026",
    description:
      "A workout tracker with gesture-driven navigation, progress rings, and Apple Health / Google Fit sync.",
    tech: ["Flutter", "Dart", "HealthKit", "SQLite"],
    color: "#e11d48",
    ink: "#be123c",
    deep: "#22070e",
    screen: "fitness",
    stat: { value: "Gesture", label: "driven navigation" },
  },
];

export const services = [
  {
    title: "Flutter App Development",
    body: "Android and iOS apps from a single codebase, from the first screen to the store release.",
  },
  {
    title: "UI/UX Design",
    body: "Minimal, clear, user-focused interfaces designed in Figma and built pixel-true.",
  },
  {
    title: "Firebase & API Integration",
    body: "Auth, Firestore, notifications and REST APIs, wired up with clean state management.",
  },
  {
    title: "Full Stack Development",
    body: "Node.js services and admin dashboards that keep the app and the business in sync.",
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
  { name: "Android Studio", group: "Tools" },
  { name: "Xcode", group: "Tools" },
  { name: "Postman", group: "Tools" },
];

export const timeline = [
  {
    year: "2024",
    title: "The spark",
    body: "Fell in love with Flutter's declarative UI and hot reload. Built my first apps and never looked back.",
  },
  {
    year: "2024",
    title: "Design awakening",
    body: "Went deep into UI/UX: Figma, typography, spacing systems and the psychology of interfaces.",
  },
  {
    year: "2025",
    title: "Joined Vovrit IT Services",
    body: "Started as a Flutter Developer, shipping production apps and owning features end to end.",
  },
  {
    year: "2026",
    title: "Full stack & beyond",
    body: "Expanding into full-stack development and taking on more responsibility for interface quality.",
  },
];
