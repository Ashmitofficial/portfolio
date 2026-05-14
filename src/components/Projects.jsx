// src/components/Projects.jsx
import { useRef, useState, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  { id: '01', name: 'SmartPause', tags: ['React', 'Node.js'], github: 'https://github.com/Ashmitofficial/SmartPause', desc: 'A glassmorphic subscription manager with an intent engine that scores subscriptions, simulates financial impact, and predicts upcoming auto-debits.' },
  { id: '02', name: 'Domain Expansion', tags: ['Python', 'Tensorflow', 'OpenCV'], github: 'https://github.com/Ashmitofficial/JJK-Domain-Expansion', desc: 'A real-time hand gesture recognition app that triggers JJK-inspired domain expansion animations using MediaPipe and TensorFlow.' }
];

export default function Projects() {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [images, setImages] = useState({});
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  const handleDrop = (e, id) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setImages(prev => ({ ...prev, [id]: ev.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  return (
    <section id="projects" style={{ position: 'relative' }}>
      <h2 className="heading-section" style={{ marginBottom: '2rem' }}>Selected Works.</h2>
      
      <div style={{ borderTop: '1px solid var(--border)' }}>
        {projects.map((proj, i) => {
          const ref = useRef(null);
          const inView = useInView(ref, { once: true, margin: '-10%' });
          
          return (
            <motion.div
              key={proj.id}
              ref={ref}
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : { opacity: 0 }}
              transition={{ duration: 0.6 }}
            >
              <motion.div
                initial={{ scaleX: 0 }}
                animate={inView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                style={{ height: '1px', background: 'var(--accent)', originX: 0 }}
              />
              
              <div
                style={{
                  display: 'grid', gridTemplateColumns: 'minmax(50px, auto) 1fr auto', gap: '2rem', alignItems: 'center',
                  padding: '4rem 1rem', borderBottom: '1px solid var(--border)', position: 'relative',
                  color: hoveredIdx === i ? 'var(--text)' : 'var(--text-muted)',
                  transition: 'background 0.4s',
                  background: hoveredIdx === i ? 'rgba(232, 82, 31, 0.04)' : 'transparent'
                }}
                className="hover-trigger"
                onMouseEnter={() => setHoveredIdx(i)}
                onMouseLeave={() => setHoveredIdx(null)}
              >
                <div style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)', color: hoveredIdx === i ? 'var(--accent)' : 'inherit', transition: 'color 0.3s' }}>
                  {proj.id}
                </div>
                
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 'clamp(2rem, 5vw, 4rem)', fontWeight: 300, color: hoveredIdx === i ? 'var(--text)' : 'inherit' }}>
                    {proj.name}
                  </div>
                  <motion.p
                    initial={false}
                    animate={{ opacity: hoveredIdx === i ? 1 : 0, y: hoveredIdx === i ? 0 : 8 }}
                    transition={{ duration: 0.3 }}
                    className="text-body"
                    style={{ color: 'var(--text-muted)', fontSize: '0.9rem', maxWidth: '500px', marginTop: '0.5rem', lineHeight: 1.5 }}
                  >
                    {proj.desc}
                  </motion.p>
                </div>

                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', justifyContent: 'flex-end', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    {proj.tags.map(tag => (
                      <span key={tag} className="text-mono">{tag}</span>
                    ))}
                  </div>
                  
                  <motion.div 
                    initial={false}
                    animate={{ opacity: hoveredIdx === i ? 1 : 0, y: hoveredIdx === i ? 0 : 10 }}
                    style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}
                  >
                    <a href={proj.github} target="_blank" rel="noopener noreferrer" className="text-mono hover-trigger" style={{ color: 'var(--accent)', textDecoration: 'none' }}>GitHub ↗</a>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Floating Preview Image */}
      <motion.div
        animate={{
          x: mousePos.x + 20, 
          y: mousePos.y - 100, 
          opacity: hoveredIdx !== null && images[projects[hoveredIdx]?.id] ? 1 : 0,
          scale: hoveredIdx !== null && images[projects[hoveredIdx]?.id] ? 1 : 0.9
        }}
        transition={{ type: 'spring', stiffness: 200, damping: 25, mass: 0.5 }}
        style={{
          position: 'fixed', top: 0, left: 0, width: '320px', height: '200px', pointerEvents: 'none', zIndex: 90,
          borderRadius: '8px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.15)', background: '#EAE4DD'
        }}
      >
        {hoveredIdx !== null && images[projects[hoveredIdx]?.id] && (
          <img src={images[projects[hoveredIdx]?.id]} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="Project Preview" />
        )}
      </motion.div>
    </section>
  );
}
