// src/components/Hero.jsx
import { motion, useMotionTemplate, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

// Architectural geometric shapes for the parallax background
const shapes = [
  { type: 'rect', x: '8%', y: '12%', w: 120, h: 80, rotate: 15, opacity: 0.035 },
  { type: 'circle', x: '85%', y: '20%', w: 90, h: 90, rotate: 0, opacity: 0.03 },
  { type: 'rect', x: '75%', y: '65%', w: 150, h: 40, rotate: -8, opacity: 0.025 },
  { type: 'rect', x: '12%', y: '72%', w: 60, h: 140, rotate: 5, opacity: 0.03 },
  { type: 'circle', x: '45%', y: '85%', w: 60, h: 60, rotate: 0, opacity: 0.02 },
  { type: 'rect', x: '90%', y: '45%', w: 45, h: 120, rotate: 20, opacity: 0.025 },
  { type: 'rect', x: '30%', y: '8%', w: 100, h: 30, rotate: -3, opacity: 0.02 },
  // Tree branch shadow lines
  { type: 'line', x: '5%', y: '30%', w: 200, h: 2, rotate: 35, opacity: 0.03 },
  { type: 'line', x: '7%', y: '32%', w: 130, h: 2, rotate: 50, opacity: 0.025 },
  { type: 'line', x: '88%', y: '75%', w: 160, h: 2, rotate: -25, opacity: 0.02 },
  { type: 'line', x: '92%', y: '78%', w: 100, h: 2, rotate: -40, opacity: 0.025 },
  // Additional depth shapes
  { type: 'rect', x: '55%', y: '15%', w: 35, h: 35, rotate: 45, opacity: 0.02 },
  { type: 'circle', x: '20%', y: '50%', w: 45, h: 45, rotate: 0, opacity: 0.018 },
];

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollY } = useScroll();

  // Parallax transforms — shapes move slower than scroll (depth illusion)
  const shapesY = useTransform(scrollY, [0, 800], [0, -120]);
  const shapesX = useTransform(scrollY, [0, 800], [0, 15]);
  const portraitY = useTransform(scrollY, [0, 700], [0, 130]);
  const portraitScale = useTransform(scrollY, [0, 700], [1, 1.045]);
  const nameY = useTransform(scrollY, [0, 700], [-36, 24]);
  const greetingOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroOpacity = useTransform(scrollY, [0, 700], [1, 0]);
  const heroBlur = useTransform(scrollY, [0, 300, 900], [0, 0, 14]);
  const heroFilter = useMotionTemplate`blur(${heroBlur}px)`;

  // Entry animation variants
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.25, 0.46, 0.45, 0.94] } }
  };

  const fadeIn = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { duration: 1.2, ease: 'easeOut' } }
  };

  const scaleIn = {
    hidden: { opacity: 0, scale: 0.92 },
    show: { opacity: 1, scale: 1, transition: { duration: 1.4, ease: [0.25, 0.46, 0.45, 0.94] } }
  };

  return (
    <motion.section
      id="top"
      ref={sectionRef}
      style={{
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 0,
        margin: 0,
        maxWidth: '100%',
        overflow: 'hidden',
        filter: heroFilter,
      }}
    >
      {/* === Layer 0: Parallax Architectural Shapes === */}
      <motion.div
        style={{
          position: 'absolute',
          inset: 0,
          y: shapesY,
          x: shapesX,
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        {shapes.map((shape, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: shape.opacity }}
            transition={{ duration: 2, delay: 0.5 + i * 0.1 }}
            style={{
              position: 'absolute',
              left: shape.x,
              top: shape.y,
              width: shape.w,
              height: shape.h,
              transform: `rotate(${shape.rotate}deg)`,
              borderRadius: shape.type === 'circle' ? '50%' : shape.type === 'line' ? '1px' : '3px',
              background: shape.type === 'line'
                ? 'rgba(26, 26, 26, 0.06)'
                : 'transparent',
              border: shape.type === 'line'
                ? 'none'
                : '1px solid rgba(26, 26, 26, 0.06)',
              filter: 'blur(1px)',
            }}
          />
        ))}
      </motion.div>

      {/* === Layer 1: Large Calligraphic Name (BEHIND portrait) === */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          y: nameY,
          zIndex: 1,
          pointerEvents: 'none',
        }}
      >
        <motion.h1
          variants={fadeIn}
          className="heading-hero"
          style={{
            userSelect: 'none',
            whiteSpace: 'nowrap',
            letterSpacing: '-0.02em',
          }}
        >
          Ashmit
        </motion.h1>
      </motion.div>

      {/* === Layer 2: Portrait Cutout (IN FRONT of name) === */}
      <motion.div
        style={{
          position: 'relative',
          zIndex: 2,
          y: portraitY,
          scale: portraitScale,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          height: '100vh',
          maxHeight: '100vh',
          width: '100%',
          pointerEvents: 'none',
        }}
      >
        <motion.img
          src="/image_3.png"
          alt="Ashmit — Creative Developer"
          variants={scaleIn}
          initial="hidden"
          animate="show"
          whileHover={{ scale: 1.01 }}
          style={{
            height: '100%',
            maxHeight: '100%',
            width: 'auto',
            objectFit: 'contain',
            objectPosition: 'center bottom',
            pointerEvents: 'auto',
            filter: 'drop-shadow(8px 12px 24px rgba(26, 26, 26, 0.18)) drop-shadow(2px 4px 8px rgba(26, 26, 26, 0.12))',
            // Multiply blend keeps the cutout integrated with the paper texture.
            mixBlendMode: 'multiply',
          }}
        />
      </motion.div>

      {/* === Layer 3: Bottom-left Greeting === */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        style={{
          position: 'absolute',
          bottom: 'clamp(2rem, 5vh, 4rem)',
          left: 'clamp(1.5rem, 4vw, 3rem)',
          zIndex: 3,
          opacity: greetingOpacity,
        }}
      >
        <motion.p
          variants={fadeUp}
          className="hero-greeting"
        >
          Hello, I'm Ashmit.
        </motion.p>
      </motion.div>

      {/* === Layer 4: Bottom-right Scroll Indicator === */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 1.5 }}
        style={{
          position: 'absolute',
          bottom: 'clamp(2rem, 5vh, 4rem)',
          right: 'clamp(1.5rem, 4vw, 3rem)',
          zIndex: 3,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '0.5rem',
          opacity: heroOpacity,
        }}
      >
        <span
          className="text-mono"
          style={{
            fontSize: '0.7rem',
            color: 'var(--text-subtle)',
            writingMode: 'vertical-rl',
            letterSpacing: '0.15em',
          }}
        >
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            width: '1px',
            height: '30px',
            background: 'linear-gradient(to bottom, var(--text-subtle), transparent)',
          }}
        />
      </motion.div>

      {/* === Subtle Risograph color offset decorative element === */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 'clamp(280px, 50vw, 500px)',
          height: 'clamp(280px, 50vw, 500px)',
          borderRadius: '50%',
          border: '1px solid rgba(232, 82, 31, 0.06)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 1.2 }}
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(calc(-50% + 3px), calc(-50% + 3px))',
          width: 'clamp(280px, 50vw, 500px)',
          height: 'clamp(280px, 50vw, 500px)',
          borderRadius: '50%',
          border: '1px solid rgba(0, 120, 191, 0.04)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
    </motion.section>
  );
}
