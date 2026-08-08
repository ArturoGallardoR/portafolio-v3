import { useState } from "react";
import { useSmoothScroll } from "./lib/smooth-scroll";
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
  const [loaded, setLoaded] = useState(false);
  useSmoothScroll();

  return (
    <>
      {!loaded && <Preloader onExiting={() => setLoaded(true)} onDone={() => setLoaded(true)} />}
      <Cursor />
      <Nav />
      <main>
        <Hero ready={loaded} />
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
