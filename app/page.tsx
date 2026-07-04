import dynamic from "next/dynamic";
import SmoothScroll from "@/components/providers/SmoothScroll";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import TechStack from "@/sections/TechStack";
import Services from "@/sections/Services";
import Philosophy from "@/sections/Philosophy";
import Timeline from "@/sections/Timeline";
import Testimonials from "@/sections/Testimonials";
import Game from "@/sections/Game";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";

const Plexus = dynamic(() => import("@/components/backgrounds/Plexus"));
const SceneBackground = dynamic(() => import("@/components/three/SceneBackground"));
const Spotlight = dynamic(() => import("@/components/backgrounds/Spotlight"));
const Cursor = dynamic(() => import("@/components/Cursor"));

export default function Home() {
  return (
    <SmoothScroll>
      <LoadingScreen />
      <SceneBackground />
      <Plexus />
      <Spotlight />
      <Cursor />
      <div className="noise-overlay" />
      <Navbar />
      <main className="relative z-[2]">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <TechStack />
        <Services />
        <Philosophy />
        <Timeline />
        <Testimonials />
        <Game />
        <Contact />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
