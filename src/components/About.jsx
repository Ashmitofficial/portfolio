// src/components/About.jsx
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const skillCategories = [
  { label: "Languages", items: ["JavaScript", "SQL", "C++", "Python"] },
  { label: "Frontend", items: ["React", "Next.js", "Tailwind"] },
  { label: "CS Fundamentals", items: ["DSA", "OOP", "DBMS"] },
  { label: "Tools & Platforms", items: ["Git", "GitHub", "Linux"] }
];

const marqueeItems = [
  "FRONTEND DEVELOPMENT", "CREATIVE CODING", "MACHINE LEARNING",
  "FRONTEND DEVELOPMENT", "CREATIVE CODING", "MACHINE LEARNING"
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-15%" });

  return (
    <section id="about" ref={ref} style={{ paddingTop: '8rem', paddingBottom: '2rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="heading-section" style={{ marginBottom: '4rem' }}>About.</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          <div>
            <p className="text-body" style={{ color: 'var(--text-muted)' }}>
              I love building fun, creative websites that let me experiment with new technologies while learning along the way. I’m mainly focused on frontend development and enjoy creating experiences that feel clean, interactive, and visually appealing.
              <br /><br />
              I work with JavaScript, CSS, and modern web technologies, and I also practice DSA using C++. Recently, I’ve been exploring AI and how it can blend with design and creativity to build smarter and more engaging experiences.
              <br /><br />
              Outside of coding, I’m deeply interested in art, aesthetics, and bringing ideas to life through digital experiences that feel both functional and beautiful.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignContent: 'flex-start' }}>
            {skillCategories.map((category, ci) => (
              <div key={ci}>
                <span className="text-mono" style={{ color: 'var(--accent)', fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '0.6rem', display: 'block' }}>
                  {category.label}
                </span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                  {category.items.map((skill, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ backgroundColor: 'var(--accent)', color: '#fff', borderColor: 'var(--accent)' }}
                      className="text-mono hover-trigger"
                      style={{
                        border: '1px solid var(--border)', padding: '0.6rem 1.2rem', borderRadius: '50px',
                        color: 'var(--text-muted)', transition: 'background-color 0.3s, color 0.3s'
                      }}
                    >
                      {skill}
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Marquee */}
      <div style={{
        width: '100vw', marginLeft: 'calc(-50vw + 50%)', marginTop: '6rem',
        padding: '1.5rem 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)',
        overflow: 'hidden', whiteSpace: 'nowrap', display: 'flex'
      }}>
        <motion.div
          animate={{ x: [0, "-50%"] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
          style={{ display: 'flex', gap: '4rem', paddingRight: '4rem', width: 'fit-content' }}
        >
          {marqueeItems.map((item, i) => (
            <span key={i} style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: 'clamp(2rem, 4vw, 3rem)', color: 'var(--border)' }}>
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
