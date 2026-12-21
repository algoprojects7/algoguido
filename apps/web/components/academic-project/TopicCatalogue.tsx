'use client';

import React, { useMemo, useState } from 'react';
import { motion as originalMotion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Sparkles,
  AlertCircle,
  Check,
  ArrowUpRight,
  Layers,
} from 'lucide-react';
import {
  PROJECT_DOMAINS,
  TOPIC_CATEGORIES,
  AIML_IMPLEMENTATION_NOTES,
  type DomainId,
} from './data';

const motion = originalMotion as any;

interface TopicCatalogueProps {
  selectedDomain: DomainId | 'all';
  onSelectDomain: (domain: DomainId | 'all') => void;
  selectedTopic: string;
  onSelectTopic: (topic: string, domainId: DomainId) => void;
}

export default function TopicCatalogue({
  selectedDomain,
  onSelectDomain,
  selectedTopic,
  onSelectTopic,
}: TopicCatalogueProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeAiSubcategory, setActiveAiSubcategory] = useState<string>('all');

  const filteredCategories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return TOPIC_CATEGORIES.filter((cat) => {
      if (selectedDomain !== 'all' && cat.domainId !== selectedDomain) {
        return false;
      }
      if (
        selectedDomain === 'ai-ml' &&
        activeAiSubcategory !== 'all' &&
        cat.id !== activeAiSubcategory
      ) {
        return false;
      }
      return true;
    })
      .map((cat) => ({
        ...cat,
        topics: query
          ? cat.topics.filter((t) => t.toLowerCase().includes(query))
          : cat.topics,
      }))
      .filter((cat) => cat.topics.length > 0);
  }, [selectedDomain, activeAiSubcategory, searchQuery]);

  const aiSubcategories = useMemo(
    () => TOPIC_CATEGORIES.filter((c) => c.domainId === 'ai-ml'),
    []
  );

  return (
    <section id="topics" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mb-10"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
            02. Academic Project Topic Catalogue
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
            Suggested starting points across{' '}
            <span className="text-[#C25E1A]">every track.</span>
          </h2>
          <p className="mt-3 text-[#57534E] text-base leading-relaxed">
            Select a topic from the catalogue below or propose an original topic within your preferred domain, subject to supervisor approval. Clicking any topic pre-fills your application below.
          </p>
        </motion.div>

        {/* Filter & Search Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 p-4 rounded-2xl bg-[#F7F3EB] border border-[#E8E0D0]">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => {
                onSelectDomain('all');
                setActiveAiSubcategory('all');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedDomain === 'all'
                  ? 'bg-[#0F2942] text-white shadow-sm'
                  : 'bg-[#FDFBF7] text-[#57534E] border border-[#E8E0D0] hover:text-[#1E242B]'
              }`}
            >
              All Domains
            </button>
            {PROJECT_DOMAINS.map((d) => (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  onSelectDomain(d.id);
                  setActiveAiSubcategory('all');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedDomain === d.id
                    ? 'bg-[#C25E1A] text-white shadow-sm'
                    : 'bg-[#FDFBF7] text-[#57534E] border border-[#E8E0D0] hover:text-[#1E242B]'
                }`}
              >
                {d.shortTitle}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-[#8C7A65] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics (e.g. MRI, SIEM, ERP)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#E8E0D0] text-sm text-[#1E242B] placeholder:text-[#8C7A65] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
            />
          </div>
        </div>

        {/* AI/ML Sub-category Filter */}
        {selectedDomain === 'ai-ml' && (
          <div className="flex flex-wrap items-center gap-2 mb-8">
            <span className="text-xs font-bold text-[#8C7A65] uppercase tracking-wider mr-1 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              AI/ML Focus:
            </span>
            <button
              type="button"
              onClick={() => setActiveAiSubcategory('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                activeAiSubcategory === 'all'
                  ? 'bg-[#0F2942] text-white'
                  : 'bg-[#F7F3EB] text-[#57534E] hover:text-[#1E242B]'
              }`}
            >
              All 5 Areas
            </button>
            {aiSubcategories.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => setActiveAiSubcategory(sub.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  activeAiSubcategory === sub.id
                    ? 'bg-[#0F2942] text-white'
                    : 'bg-[#F7F3EB] text-[#57534E] hover:text-[#1E242B]'
                }`}
              >
                {sub.title}
              </button>
            ))}
          </div>
        )}

        {/* Topic Categories */}
        <AnimatePresence mode="wait">
          {filteredCategories.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-12 text-center rounded-3xl bg-[#F7F3EB] border border-[#E8E0D0]"
            >
              <p className="text-[#57534E] font-medium">
                No topics matched &ldquo;{searchQuery}&rdquo;. Try clearing your search or propose an original topic in the Admission Form below.
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`${selectedDomain}-${activeAiSubcategory}-${searchQuery}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {filteredCategories.map((category) => (
                <div
                  key={category.id}
                  className="rounded-3xl bg-white border border-[#E8E0D0] p-6 sm:p-8 shadow-sm"
                >
                  <div className="mb-5">
                    <h3 className="text-xl font-display font-bold text-[#1E242B]">
                      {category.title}
                    </h3>
                    {category.subtitle && (
                      <p className="mt-2 text-xs sm:text-sm text-[#57534E] bg-[#F7F3EB] border border-[#E8E0D0] rounded-xl px-4 py-2.5 leading-relaxed">
                        {category.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {category.topics.map((topic) => {
                      const isChosen = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => onSelectTopic(topic, category.domainId)}
                          className={`group flex items-start justify-between gap-3 text-left p-4 rounded-2xl border transition-all ${
                            isChosen
                              ? 'bg-[#C25E1A]/5 border-[#C25E1A] text-[#1E242B] shadow-sm'
                              : 'bg-[#FDFBF7] border-[#E8E0D0] hover:bg-[#F7F3EB] hover:border-[#D6C9B2] text-[#1E242B]'
                          }`}
                        >
                          <span className="text-sm font-medium leading-snug">
                            {topic}
                          </span>
                          <span
                            className={`shrink-0 mt-0.5 w-6 h-6 rounded-full flex items-center justify-center transition-colors ${
                              isChosen
                                ? 'bg-[#C25E1A] text-white'
                                : 'bg-white text-[#8C7A65] border border-[#E8E0D0] group-hover:text-[#C25E1A] group-hover:border-[#C25E1A]'
                            }`}
                          >
                            {isChosen ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* AI/ML Implementation Notes Callout */}
        {(selectedDomain === 'all' || selectedDomain === 'ai-ml') && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="mt-10 rounded-3xl bg-[#F7F3EB] border border-[#E8E0D0] p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-xl bg-[#0F2942] text-white flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-display font-bold text-base text-[#1E242B]">
                  AI/ML Implementation Notes
                </h4>
                <p className="text-xs text-[#57534E]">
                  Important scope & ethical guidelines for AI/ML candidates
                </p>
              </div>
            </div>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {AIML_IMPLEMENTATION_NOTES.map((note, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-[#57534E] bg-[#FDFBF7] p-4 rounded-2xl border border-[#E8E0D0]"
                >
                  <Sparkles className="w-4 h-4 text-[#C25E1A] shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{note}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </section>
  );
}
