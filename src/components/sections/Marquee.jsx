import React, { useRef } from 'react';
import { m, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { positioning } from '../../data/portfolio.js';
import useReducedMotion from '../../hooks/useReducedMotion.js';

// Scroll-velocity reactive infinite marquee. Scrolls smoothly at rest, accelerates and
// tilts slightly with scroll velocity, pauses on hover, and freezes under reduced motion.
export default function Marquee() {
  const reduced = useReducedMotion();
  const hoveredRef = useRef(false);
  const directionRef = useRef(-1);
  const baseX = useMotionValue(0);

  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 320 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1200], [0, 3.2], { clamp: false });
  const skewX = useTransform(smoothVelocity, [-1800, 0, 1800], [-2.5, 0, 2.5], { clamp: true });
  const x = useTransform(baseX, v => `${v}%`);

  useAnimationFrame((_time, delta) => {
    if (reduced || hoveredRef.current) return;
    const clampedDelta = Math.min(delta, 64) / 1000;
    const v = velocityFactor.get();

    if (v < -0.05) directionRef.current = 1;
    else if (v > 0.05) directionRef.current = -1;

    const speed = 1.65 + Math.min(Math.abs(v), 5) * 1.9;
    let next = baseX.get() + directionRef.current * speed * clampedDelta;
    next = (((next % 50) + 50) % 50) - 50;
    baseX.set(next);
  });

  const track = hidden => (
    <ul className="marquee-track" aria-hidden={hidden || undefined}>
      {positioning.map(item => (
        <li key={item}>
          {item}
          <span className="marquee-star" aria-hidden="true">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div
      className="marquee"
      role="region"
      aria-label="Areas of expertise"
      onMouseEnter={() => { hoveredRef.current = true; }}
      onMouseLeave={() => { hoveredRef.current = false; }}
    >
      <m.div className="marquee-inner" style={reduced ? undefined : { x, skewX }}>
        {track(false)}
        {track(true)}
      </m.div>
    </div>
  );
}
