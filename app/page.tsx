import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import MedicalEquipment from "@/components/sections/MedicalEquipment";
import BiomedicalEnvironment from "@/components/sections/BiomedicalEnvironment";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Notes from "@/components/sections/Notes";
import Contact from "@/components/sections/Contact";
import EcgWaveform from "@/components/ui/EcgWaveform";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills />
        {/* animated divider between skills and equipment */}
        <div className="bg-paper dark:bg-night" aria-hidden="true">
          <EcgWaveform className="mx-auto h-16 w-full max-w-5xl text-teal/25" />
        </div>
        <MedicalEquipment />
        <BiomedicalEnvironment />
        <Projects />
        <Certifications />
        <Notes />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
