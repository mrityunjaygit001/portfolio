import Navbar from "@/components/Navbar";
import Effects from "@/components/Effects";
import Hero from "@/sections/Hero";
import Projects from "@/sections/Projects";
import About from "@/sections/About";
import Skills from "@/sections/Skills";
import Experience from "@/sections/Experience";
import Services from "@/sections/Services";
import Philosophy from "@/sections/Philosophy";
import Timeline from "@/sections/Timeline";
import Game from "@/sections/Game";
import Contact from "@/sections/Contact";
import Footer from "@/sections/Footer";
import Resume from "@/sections/Resume";
import { site } from "@/lib/data";
import { siteUrl } from "@/lib/site-url";

export default function Home() {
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
    <Effects />
    <Navbar />
    <main id="main" tabIndex={-1}>
      <Hero /><Projects /><Skills /><About /><Experience /><Resume />
      <Services /><Philosophy /><Timeline /><Game /><Contact />
    </main>
    <Footer />
  </>;
}
