import React, { useEffect, useState } from 'react';
import { AnimatePresence, m } from 'motion/react';
import { LuArrowUp } from 'react-icons/lu';
import { scrollToTarget } from '../../hooks/useSmoothScroll.js';

export default function BackToTop() {
  const [scrolled, setScrolled] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 1.2);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const footer = document.querySelector('.site-footer');
    if (!footer || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => setFooterVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  const visible = scrolled && !footerVisible;

  return (
    <AnimatePresence>
      {visible && (
        <m.button
          type="button"
          className="back-to-top"
          aria-label="Back to top"
          onClick={() => {
            scrollToTarget(0);
            document.querySelector('.brand')?.focus({ preventScroll: true });
          }}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.25 }}
          whileTap={{ scale: 0.92 }}
        >
          <LuArrowUp aria-hidden="true" />
        </m.button>
      )}
    </AnimatePresence>
  );
}
