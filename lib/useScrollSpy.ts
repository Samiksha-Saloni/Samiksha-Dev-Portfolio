'use client';

import { useEffect, useState } from 'react';

const DEFAULT_OFFSET = 120;

export function useScrollSpy(sectionIds: string[], offset: number = DEFAULT_OFFSET) {
  const [activeId, setActiveId] = useState<string | null>(sectionIds[0] ?? null);

  useEffect(() => {
    const handleScroll = () => {
      let current: string | null = null;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top - offset <= 0 && rect.bottom - offset > 0) {
          current = id;
          break;
        }
      }

      if (!current) {
        const lastId = sectionIds[sectionIds.length - 1];
        const lastEl = lastId ? document.getElementById(lastId) : null;
        if (lastEl && lastEl.getBoundingClientRect().top - offset <= 0) {
          current = lastId;
        }
      }

      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeId;
}

