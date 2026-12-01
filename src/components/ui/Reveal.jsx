import React from 'react';
import { m } from 'motion/react';
import useReducedMotion from '../../hooks/useReducedMotion.js';

export const EASE = [0.22, 1, 0.36, 1];

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } }
};

const blurVariants = {
  hidden: { opacity: 0, y: 14, filter: 'blur(10px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.68, ease: EASE } }
};

const group = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.03 } }
};

const viewport = { once: true, amount: 0.1, margin: '0px 0px -4% 0px' };

// Scroll-triggered reveal. `as` picks the element; `stagger` sequences direct <RevealItem>
// children; `blur` adds an optical focus-pull reveal (disabled under reduced motion).
export function Reveal({ as = 'div', stagger = false, blur = false, children, ...rest }) {
  const reduced = useReducedMotion();
  const Component = m[as];
  const activeVariants = stagger ? group : blur && !reduced ? blurVariants : variants;
  return (
    <Component variants={activeVariants} initial="hidden" whileInView="visible" viewport={viewport} {...rest}>
      {children}
    </Component>
  );
}

export function RevealItem({ as = 'div', blur = false, children, ...rest }) {
  const reduced = useReducedMotion();
  const Component = m[as];
  return (
    <Component variants={blur && !reduced ? blurVariants : variants} {...rest}>
      {children}
    </Component>
  );
}
