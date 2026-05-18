// src/App.tsx
// Main application component - assembles all sections

import Cursor from './components/ui/Cursor';
import Particles from './components/ui/Particles';
import Navbar from './components/ui/Navbar';
import Footer from './components/ui/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Timeline from './components/sections/Timeline';
import Projects from './components/sections/Projects';
import Certifications from './components/sections/Certifications';
import Leadership from './components/sections/Leadership';
import Contact from './components/sections/Contact';

export default function App() {
  return (
    <div className="relative min-h-screen bg-void text-white">
      {/* Global effects */}
      // <Cursor />
// <Particles count={50} />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Timeline />
        <Projects />
        <Certifications />
        <Leadership />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
