import fs from "node:fs";
import path from "node:path";
import Navbar from "@/components/Navbar";
import SmoothScroll from "@/components/SmoothScroll";
import HeroEnergy from "@/sections/HeroEnergy";
import HeroVideo from "@/sections/HeroVideo";
import Statement from "@/sections/Statement";
import Flight from "@/sections/Flight";
import About from "@/sections/About";
import Work from "@/sections/Work";
import Journey from "@/sections/Journey";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import { site } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

/** Drop a photo at public/media/portrait.(png|webp|jpg) and it is used automatically (a cut-out PNG looks best). */
function findPortrait() {
  for (const ext of ["png", "webp", "jpg", "jpeg"]) {
    const file = path.join(process.cwd(), "public", "media", `portrait.${ext}`);
    if (fs.existsSync(file) && fs.statSync(file).size > 0) return `/media/portrait.${ext}`;
  }
  return null;
}

/** First existing, non-empty file in public/media from a list of names. */
function findMedia(names: string[]) {
  for (const name of names) {
    const file = path.join(process.cwd(), "public", "media", name);
    if (fs.existsSync(file) && fs.statSync(file).size > 0) return `/media/${name}`;
  }
  return null;
}

/** Drop public/media/hero.mp4 (optionally hero-mobile.mp4 and hero-poster.jpg) and the hero switches to video. */
function findHeroVideo() {
  const src = findMedia(["hero.mp4", "hero.webm"]);
  if (!src) return null;
  return {
    src,
    mobileSrc: findMedia(["hero-mobile.mp4", "hero-mobile.webm"]),
    poster: findMedia(["hero-poster.jpg", "hero-poster.webp", "hero-poster.png"]),
    mode: site.heroVideoMode,
  };
}

export default function Home() {
  const portrait = findPortrait();
  const heroVideo = findHeroVideo();
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "ProfilePage",
      ...(siteUrl ? { url: siteUrl } : {}),
      name: `${site.name} — Flutter Developer Portfolio`,
      description: site.tagline,
      mainEntity: {
        "@type": "Person", name: site.name, jobTitle: site.role,
        description: site.tagline,
        worksFor: { "@type": "Organization", name: site.company },
        knowsAbout: ["Flutter", "Dart", "UI/UX Design", "Firebase", "Mobile application development"],
      },
    }).replace(/</g, "\\u003c") }} />
    <a className="skip-link" href="#main">Skip to content</a>
    <SmoothScroll />
    <Navbar />
    <main id="main" tabIndex={-1}>
      {heroVideo ? <HeroVideo {...heroVideo} /> : <HeroEnergy />}
      <Statement />
      <Flight />
      <About portrait={portrait} />
      <Work />
      <Journey />
      <Contact />
    </main>
    <Footer />
  </>;
}
