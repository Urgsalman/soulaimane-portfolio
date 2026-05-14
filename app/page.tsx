import Navbar from "@/components/Navbar";

import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Experience from "@/sections/Experience";
import Projects from "@/sections/Projects";
import Skills from "@/sections/Skills";
import Contact from "@/sections/Contact";
import Certifications from "@/sections/Certifications";
import Leadership from "@/sections/Leadership";
import Education from "@/sections/Education";
import Languages from "@/sections/Languages";

export default function Home() {
  return (
    <main className="pt-20">

      <Navbar />

      <Hero />

      <Experience />

      <Projects />

      <About />

      <Skills />

      <Certifications />

      <Leadership />

      <Education />

      <Languages />

      <Contact />

    </main>
  );
}