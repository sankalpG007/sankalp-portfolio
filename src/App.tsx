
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
import Cursor from './components/ui/Cursor';

export default function App() {
  return (
    <div className="relative min-h-screen bg-void text-white">
      <Cursor />
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Timeline />
        <Certifications />
        <Leadership />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
