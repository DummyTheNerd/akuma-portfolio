/* eslint-disable @typescript-eslint/no-unused-vars */

import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Projects from "@/components/home/Projects";
import Qualifications from "@/components/home/Qualifications";
import Experience from "@/components/home/Experience";
import Research from "@/components/home/Research";
import Writing from "@/components/home/Writing";
import Contact from "@/components/home/Contact"
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Qualifications />
      <Experience />
      <Research />
      <Writing />
    </main>
  );
}
