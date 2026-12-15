import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

const ScrollReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { amount: 0.1 });
  const reduceMotion = useReducedMotion();
  const entrance = reduceMotion
    ? { type: 'tween', duration: 1, ease: [0.16, 1, 0.3, 1], delay }
    : { type: 'spring', stiffness: 42, damping: 15, mass: 1.7, delay };
  const startingPose = reduceMotion
    ? { opacity: 0.2, y: -220, scale: 0.97, rotateX: -4, transformPerspective: 1100, filter: 'blur(4px)' }
    : { opacity: 0.2, y: -620, scale: 0.92, rotateX: -13, transformPerspective: 1100, filter: 'blur(12px)' };

  return (
    <div ref={ref} className="section-reveal">
      <motion.div
        className="section-reveal-content"
        initial={startingPose}
        animate={isInView ? {
          opacity: 1,
          y: 0,
          scale: 1,
          rotateX: 0,
          transformPerspective: 1100,
          filter: 'blur(0px)',
        } : startingPose}
        transition={entrance}
        style={{ transformPerspective: 1100 }}
      >
        {children}
      </motion.div>
    </div>
  );
};

export default ScrollReveal;
