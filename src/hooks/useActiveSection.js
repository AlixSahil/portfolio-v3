import { useEffect, useState } from 'react';

// Tracks which section is active below the header trigger line, preventing the
// nav indicator from flickering to null between section boundaries.
export default function useActiveSection(sectionIds) {
  const [active, setActive] = useState(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      rafId = 0;
      const triggerY = Math.max(140, window.innerHeight * 0.38);

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        const lastId = sectionIds[sectionIds.length - 1] || null;
        setActive(prev => (prev === lastId ? prev : lastId));
        return;
      }

      let current = null;
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= triggerY) {
          current = id;
        } else {
          break;
        }
      }

      setActive(prev => (prev === current ? prev : current));
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sectionIds]);

  return active;
}
