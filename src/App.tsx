import { useState } from "react";
import { useSmoothScroll } from "./lib/smooth-scroll";
import { ParticleWorld } from "./particles/ParticleWorld";
import { SectionWorlds } from "./particles/SectionWorlds";
import { engine } from "./particles/engine";
import { Preloader } from "./components/Preloader";
import { Cursor } from "./components/Cursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { About } from "./components/About";
import { Projects } from "./components/Projects";
import { Pipeline } from "./components/Pipeline";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  const [exiting, setExiting] = useState(false);
  const [loaded, setLoaded] = useState(false);
  useSmoothScroll();

  return (
    <>
      <ParticleWorld />
      <SectionWorlds />
      {!loaded && (
        <Preloader
          onExiting={() => {
            setExiting(true);
            // defer: escaping the preloader's gsap context is required — its
            // revert-on-unmount would otherwise kill the reveal tweens
            setTimeout(() => engine.reveal(), 0);
          }}
          onDone={() => setLoaded(true)}
        />
      )}
      <Cursor />
      <Nav />
      <main>
        <Hero ready={exiting} />
        <Marquee />
        <About />
        <Projects />
        <Pipeline />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
