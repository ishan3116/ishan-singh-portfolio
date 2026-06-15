import { useEffect, useState } from 'react';

/**
 * Tracks which section is currently in view based on scroll position.
 * Returns the id of the active section.
 */
export function useScrollSpy(sectionIds, offset = 120) {
  const [activeId, setActiveId] = useState(sectionIds[0] ?? '');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + offset;
      let current = sectionIds[0] ?? '';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }

      // Snap to last section when near the bottom of the page.
      if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 4) {
        current = sectionIds[sectionIds.length - 1];
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}
