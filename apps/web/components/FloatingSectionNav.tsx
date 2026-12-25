'use client';

import React, { useEffect, useState } from 'react';
import { motion as originalMotion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Compass, X } from 'lucide-react';

const motion = originalMotion as any;

export interface SectionNavItem {
  id: string;
  label: string;
}

interface FloatingSectionNavProps {
  sections: SectionNavItem[];
}

export default function FloatingSectionNav({ sections }: FloatingSectionNavProps) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id || '');
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [showTopBtn, setShowTopBtn] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 240);

      const scrollPos = window.scrollY + 180;
      let current = sections[0]?.id || '';
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [sections]);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeLabel = sections.find((s) => s.id === activeId)?.label || 'Sections';

  return (
    <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {isOpen && (
          <motion.nav
            aria-label="Page section navigation"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-56 rounded-2xl bg-white/95 dark:bg-navy-950/95 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-[0_18px_45px_rgba(15,23,42,0.16)] p-2"
          >
            <div className="flex items-center justify-between px-2.5 py-1.5 mb-1 border-b border-slate-200/70 dark:border-white/10">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">
                Jump to Section
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-0.5 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-white"
                aria-label="Close page navigation"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="flex flex-col gap-0.5">
              {sections.map((sec) => {
                const isActive = activeId === sec.id;
                return (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => scrollTo(sec.id)}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between transition-colors ${
                      isActive
                        ? 'bg-[#0052cc]/10 dark:bg-blue-500/15 text-[#0052cc] dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    <span>{sec.label}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-[#0052cc] dark:bg-blue-400' : 'bg-slate-300 dark:bg-slate-600'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 dark:bg-navy-950/95 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-[0_12px_30px_rgba(15,23,42,0.12)] text-xs font-bold text-slate-900 dark:text-white hover:border-[#0052cc] dark:hover:border-blue-400 transition-all"
        >
          <Compass className="w-4 h-4 text-[#0052cc] dark:text-blue-400" />
          <span>{activeLabel}</span>
        </button>

        {showTopBtn && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="w-10 h-10 rounded-full bg-[#0F2942] hover:bg-[#0052cc] text-white shadow-[0_12px_30px_rgba(15,41,66,0.22)] flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
