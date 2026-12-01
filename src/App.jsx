import React, { useEffect, useState } from 'react';
import { m, useScroll, useSpring } from 'motion/react';
import { navItems } from './data/portfolio.js';
import useSmoothScroll from './hooks/useSmoothScroll.js';
import useActiveSection from './hooks/useActiveSection.js';
import useTheme from './hooks/useTheme.js';
import Header from './components/sections/Header.jsx';
import Hero from './components/sections/Hero.jsx';
import Marquee from './components/sections/Marquee.jsx';
import About from './components/sections/About.jsx';
import Work from './components/sections/Work.jsx';
import Experience from './components/sections/Experience.jsx';
import Skills from './components/sections/Skills.jsx';
import Credentials from './components/sections/Credentials.jsx';
import Contact from './components/sections/Contact.jsx';
import Footer from './components/sections/Footer.jsx';
import BackToTop from './components/ui/BackToTop.jsx';
import CommandPalette from './components/ui/CommandPalette.jsx';

const sectionIds = navItems.map(item => item.id);

export default function App() {
  useSmoothScroll();
  const activeSection = useActiveSection(sectionIds);
  const [theme, toggleTheme] = useTheme();
  const [selectedProject, setSelectedProject] = useState(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });

  useEffect(() => {
    const onKeyDown = event => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 'k') {
        if (document.querySelector('dialog[open]:not(.cmd-dialog)')) return;
        event.preventDefault();
        setCmdOpen(open => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <m.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <Header activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} onOpenCommand={() => setCmdOpen(true)} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <About />
        <Work selectedProject={selectedProject} onSelectProject={setSelectedProject} />
        <Experience />
        <Skills onOpenProject={setSelectedProject} />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenProject={setSelectedProject}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
    </>
  );
}
