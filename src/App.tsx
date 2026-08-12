import { useState } from 'react';
import { LoadingScreen } from '@/components/LoadingScreen';
import { Navbar } from '@/components/Navbar';
import { ParticleBackground } from '@/components/ParticleBackground';
import { HudOverlay } from '@/components/HudOverlay';
import { CustomCursor } from '@/components/CustomCursor';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Experience } from '@/sections/Experience';
import { Achievements } from '@/sections/Achievements';
import { Education } from '@/sections/Education';
import { Contact } from '@/sections/Contact';
import { Footer } from '@/sections/Footer';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="scanlines relative min-h-screen overflow-x-hidden bg-base-900 text-slate-200">
      <LoadingScreen onDone={() => setLoaded(true)} />
      <CustomCursor />
      <ParticleBackground />
      <HudOverlay />
      <Navbar />

      <main
        className={`transition-opacity duration-700 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <Education />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
