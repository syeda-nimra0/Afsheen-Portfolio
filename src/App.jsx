import useLenis from "./hooks/useLenis";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import SeamDivider from "./components/SeamDivider";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Timeline from "./sections/Timeline";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Contact from "./sections/Contact";
import CTA from "./sections/CTA";

export default function App() {
  useLenis();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SeamDivider />
        <Experience />
        <SeamDivider flip />
        <Timeline />
        <SeamDivider />
        <Skills />
        <SeamDivider flip />
        <Work />
        <SeamDivider />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
