import { BackgroundCanvas } from './components/ui/BackgroundCanvas';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/sections/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Experience } from './components/sections/Experience';
import { Projects } from './components/sections/Projects';
import { Skills } from './components/sections/Skills';
import { Education } from './components/sections/Education';
import { Leadership } from './components/sections/Leadership';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

export function App() {
  return (
    <div className="relative min-h-screen bg-[#0B0F17] text-slate-200 overflow-x-hidden selection:bg-cyan-500/30 selection:text-cyan-200">
      <BackgroundCanvas />
      <CustomCursor />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Leadership />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
