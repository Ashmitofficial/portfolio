// src/components/CustomCursor.jsx
import { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  const cursorX = useSpring(0, { stiffness: 500, damping: 28 });
  const cursorY = useSpring(0, { stiffness: 500, damping: 28 });
  const dotX = useSpring(0, { stiffness: 1000, damping: 40 });
  const dotY = useSpring(0, { stiffness: 1000, damping: 40 });

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsTouch(true);
      return;
    }

    const mMove = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      dotX.set(e.clientX);
      dotY.set(e.clientY);
    };

    const mOver = (e) => {
      const target = e.target;
      if (
        target.tagName.toLowerCase() === 'a' || 
        target.tagName.toLowerCase() === 'button' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('hover-trigger')
      ) {
        setHovered(true);
      } else {
        setHovered(false);
      }
    };

    window.addEventListener('mousemove', mMove);
    window.addEventListener('mouseover', mOver);

    return () => {
      window.removeEventListener('mousemove', mMove);
      window.removeEventListener('mouseover', mOver);
    };
  }, [cursorX, cursorY, dotX, dotY]);

  if (isTouch) return null;

  return (
    <>
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 10000,
          width: '6px', height: '6px', background: 'var(--text)', borderRadius: '50%',
          x: dotX, y: dotY, translateX: '-50%', translateY: '-50%'
        }}
        animate={{ scale: hovered ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      />
      <motion.div
        style={{
          position: 'fixed', top: 0, left: 0, pointerEvents: 'none', zIndex: 9999,
          width: '32px', height: '32px', border: '1px solid var(--text-muted)', borderRadius: '50%',
          x: cursorX, y: cursorY, translateX: '-50%', translateY: '-50%'
        }}
        animate={{
          scale: hovered ? 1.5 : 1,
          borderColor: hovered ? 'var(--accent)' : 'var(--text-muted)',
          backgroundColor: hovered ? 'rgba(232, 82, 31, 0.08)' : 'transparent'
        }}
        transition={{ duration: 0.2 }}
      />
    </>
  );
}
