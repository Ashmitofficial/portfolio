// src/App.jsx
import { motion, useScroll, useTransform } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';

function App() {
  const { scrollYProgress, scrollY } = useScroll();
  const opacityBtn = useTransform(scrollY, [0, 400], [0, 1]);
  const pointerEventsBtn = useTransform(scrollY, [0, 400], ["none", "all"]);

  return (
    <>
      <div className="grain-overlay" />
      <CustomCursor />
      
      {/* Scroll Progress Bar */}
      <motion.div 
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, height: '2px', background: 'var(--accent)',
          transformOrigin: '0%', scaleX: scrollYProgress, zIndex: 9998
        }}
      />
      
      <Navigation />
      
      <main>
        <Hero />
        <About />
        <Projects />
        <Contact />
      </main>
      
      {/* Back to Top */}
      <motion.a 
        href="#top"
        className="hover-trigger"
        style={{
          position: 'fixed', bottom: '2rem', right: '2rem', width: '48px', height: '48px',
          background: 'rgba(26,26,26,0.03)', border: '1px solid var(--border)', borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 90,
          color: 'var(--text)', textDecoration: 'none', backdropFilter: 'blur(10px)',
          opacity: opacityBtn, pointerEvents: pointerEventsBtn
        }}
      >
        ↑
      </motion.a>
    </>
  );
}

export default App;
