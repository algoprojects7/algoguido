'use client';

import React, { useEffect, useState } from 'react';
import { motion as originalMotion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Compass, X } from 'lucide-react';

const motion = originalMotion as any;

export interface NavSectionItem {
  id: string;
  label: string;
}

interface FloatingPageNavProps {
  sections: NavSectionItem[];
}

export default function FloatingPageNav({ sections }: FloatingPageNavProps) {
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

  const activeLabel =
    sections.find((s) => s.id === activeId)?.label || 'Sections';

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
            className="w-52 rounded-2xl bg-white/95 backdrop-blur-md border border-[#E8E0D0] shadow-[0_18px_45px_rgba(30,36,43,0.14)] p-2"
          >
            <div className="flex items-center justify-between px-2.5 py-1.5 mb-1 border-b border-[#E8E0D0]/70">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8C7A65]">
                Jump to Section
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-0.5 rounded-md text-[#8C7A65] hover:text-[#1E242B]"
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
                        ? 'bg-[#FFF7ED] text-[#C25E1A]'
                        : 'text-[#57534E] hover:bg-[#F7F3EB] hover:text-[#1E242B]'
                    }`}
                  >
                    <span>{sec.label}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full ${
                        isActive ? 'bg-[#C25E1A]' : 'bg-[#D6C9B2]'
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
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-md border border-[#E8E0D0] shadow-[0_12px_30px_rgba(30,36,43,0.12)] text-xs font-bold text-[#1E242B] hover:border-[#C25E1A] transition-all"
        >
          <Compass className="w-4 h-4 text-[#C25E1A]" />
          <span>{activeLabel}</span>
        </button>

        {showTopBtn && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="w-10 h-10 rounded-full bg-[#0F2942] hover:bg-[#C25E1A] text-white shadow-[0_12px_30px_rgba(15,41,66,0.22)] flex items-center justify-center transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}
