import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  conductedEventsData,
  eventsFilterOptions,
  totalConfirmedEvents,
  upcomingEventsConfig,
} from '../data/eventsData';
import { artAssetSlots } from '../data/artAssets';
import FloatingArtStage from './motion/FloatingArtStage';
import ScrollInkThread from './motion/ScrollInkThread';
import SkillQuestCard from './SkillQuestCard';
import IshanyaVideoCard from './IshanyaVideoCard';
import './EventsPage.css';

function UpcomingEventModal({ event, onClose }) {
  useEffect(() => {
    if (!event) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [event, onClose]);

  const isTerracotta = event?.accent === 'terracotta';

  return (
    <AnimatePresence>
      {event && (
        <motion.div
          key="ep-upcoming-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="ep-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[105] bg-ink/70 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <motion.div
            initial={{ y: 38, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="w-full sm:max-w-md rounded-t-[26px] sm:rounded-[26px] bg-[#fcfcfd] text-[#0e0e10] border border-[#e5e7eb] shadow-2xl overflow-hidden"
          >
            <div className="sm:hidden flex justify-center pt-3 pb-1" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-[#d1d5db]" />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#e5e7eb]">
                <div className="flex items-baseline gap-3 min-w-0">
                  <div className="flex flex-col items-start shrink-0">
                    <span
                      className={`font-serif italic text-3xl sm:text-4xl leading-none ${
                        isTerracotta ? 'text-[#c2553a]' : 'text-[#4f6d9a]'
                      }`}
                    >
                      {event.datePrimary}
                    </span>
                    {event.dateSecondary && (
                      <span className="text-[10px] font-bold tracking-[0.18em] text-[#6b7280] mt-1 tabular-nums">
                        {event.dateSecondary}
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#2563eb]">
                      Upcoming Event
                    </p>
                    <h3
                      id="ep-modal-title"
                      className="font-sans font-extrabold text-xl sm:text-2xl tracking-[-0.03em] text-[#0e0e10] leading-tight mt-0.5"
                    >
                      {event.title}
                    </h3>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close event details"
                  className="w-9 h-9 shrink-0 rounded-full border border-[#d1d5db] bg-white text-[#0e0e10] hover:bg-[#0e0e10] hover:text-white flex items-center justify-center text-lg transition-colors cursor-pointer"
                >
                  &times;
                </button>
              </div>

              <div className="py-5 space-y-2.5">
                <p className="text-sm font-semibold text-[#0e0e10]">
                  {event.subtitle}
                </p>
                <p className="text-sm text-[#6b7280] leading-relaxed">
                  {event.note}
                </p>
              </div>

              <div className="pt-4 border-t border-[#e5e7eb] flex items-center justify-between gap-3">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6b7280]">
                  Open to all campus creators
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-full bg-[#0e0e10] text-white hover:bg-[#2563eb] text-xs font-semibold transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function EventsPage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedUpcoming, setSelectedUpcoming] = useState(null);

  const showConducted = activeFilter === 'all' || activeFilter === 'conducted';
  const showUpcoming = activeFilter === 'all' || activeFilter === 'upcoming';

  const scrollToCard = (elementId) => {
    const el = document.getElementById(elementId);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="page-events">
      <div className="ep-canvas pt-24 md:pt-32 pb-20 sm:pb-24 min-h-screen">
        {/* HERO SECTION */}
        <header className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-4">
          <div className="flex items-start justify-between gap-4 sm:gap-6">
            <div className="min-w-0">
              <p className="font-hand italic text-xl sm:text-2xl text-[#2563eb] leading-none mb-2.5">
                03 / club events &amp; showcases
              </p>

              <h1 className="font-sans font-extrabold uppercase text-[clamp(2.5rem,9vw,5.4rem)] leading-[0.92] tracking-[-0.045em] text-[#0e0e10]">
                <span className="ep-figma-box">
                  <span className="ep-figma-handle -top-1 -left-1" aria-hidden="true" />
                  <span className="ep-figma-handle -top-1 -right-1" aria-hidden="true" />
                  <span className="ep-figma-handle -bottom-1 -left-1" aria-hidden="true" />
                  <span className="ep-figma-handle -bottom-1 -right-1" aria-hidden="true" />
                  EVENTS
                  <span className="hidden md:inline-flex absolute -bottom-6 right-0 items-center gap-1 pointer-events-none">
                    <svg className="w-3 h-3 text-[#2563eb]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M4 2l16 9-7 2-3 8z" />
                    </svg>
                    <span className="px-2 py-0.5 rounded-full bg-[#2563eb] text-white text-[10px] font-semibold tracking-normal normal-case whitespace-nowrap">
                      {totalConfirmedEvents} Events
                    </span>
                  </span>
                </span>
              </h1>

              <p className="font-serif italic text-[clamp(1.75rem,5.4vw,3.35rem)] leading-[1.06] text-[#0e0e10] mt-4 md:mt-8">
                a place where talent exposes.
              </p>
            </div>

            {/* Tilted red rounded-rectangle stamp icon with minimalist check mark */}
            <div className="w-20 sm:w-28 md:w-32 shrink-0 pt-3 sm:pt-4">
              <FloatingArtStage slot={artAssetSlots.eventsStamp} parallaxRange={14} />
            </div>
          </div>

          {/* FILTER PILL BAR + DESKTOP ANCHOR JUMP PILLS */}
          <div className="mt-8 sm:mt-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div
              className="ep-filter-bar"
              role="tablist"
              aria-label="Filter events"
            >
              {eventsFilterOptions.map((pill) => {
                const isAct = activeFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    role="tab"
                    aria-selected={isAct}
                    onClick={() => setActiveFilter(pill.id)}
                    className={`ep-filter-pill ${isAct ? 'is-active' : ''}`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            {showConducted && (
              <div className="hidden md:flex items-center gap-2 shrink-0">
                {conductedEventsData.map((ev) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => scrollToCard(`event-${ev.id}`)}
                    className="ep-jump-pill tabular-nums"
                  >
                    {ev.num} {ev.title}
                  </button>
                ))}
              </div>
            )}
          </div>
        </header>

        {/* CONDUCTED EVENTS: STRICT ONE-BY-ONE FULL-WIDTH STACKED SHOWCASES */}
        <AnimatePresence mode="wait">
          {showConducted && (
            <motion.div
              key="ep-conducted-section"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="ep-showcase-stack mt-8 sm:mt-10"
            >
              {conductedEventsData.map((ev) =>
                ev.type === 'carousel' ? (
                  <SkillQuestCard key={ev.id} event={ev} />
                ) : (
                  <IshanyaVideoCard key={ev.id} event={ev} />
                )
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* UPCOMING EVENTS: MINIMALIST 3-COLUMN VERTICAL TIMELINE */}
        <AnimatePresence mode="wait">
          {showUpcoming && (
            <motion.section
              key="ep-upcoming-section"
              id="upcoming-events-section"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className={`max-w-5xl mx-auto px-4 sm:px-6 ${
                showConducted ? 'mt-20 sm:mt-28' : 'mt-12 sm:mt-16'
              }`}
            >
              <div className="pb-6 sm:pb-8 border-b border-[#e5e7eb]">
                <p className="text-[11px] font-bold italic uppercase tracking-[0.18em] text-[#2563eb] mb-1.5">
                  NEXT ON CALENDAR
                </p>
                <h2 className="font-sans font-extrabold uppercase text-[clamp(2rem,6vw,3.5rem)] leading-[0.96] tracking-[-0.04em] text-[#0e0e10]">
                  UPCOMING{' '}
                  <span className="font-serif italic font-normal normal-case tracking-[-0.015em] text-[1.12em]">
                    Events.
                  </span>
                </h2>
              </div>

              {/* Timeline rows with delicate thin wavy vertical red line along left date column */}
              <div className="relative pl-6 sm:pl-12">
                <ScrollInkThread
                  strokeColor="#d93025"
                  strokeWidth={1.6}
                  className="absolute left-0 sm:left-1 top-5 bottom-5 w-4 sm:w-6"
                />

                <div className="divide-y divide-[#e5e7eb]">
                  {upcomingEventsConfig.map((ev) => {
                    const isTerracotta = ev.accent === 'terracotta';
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => setSelectedUpcoming(ev)}
                        className="w-full text-left py-6 sm:py-9 px-1 sm:px-3 -mx-1 sm:-mx-3 rounded-2xl grid grid-cols-[54px_1fr_40px] sm:grid-cols-[96px_1fr_52px] items-center gap-3 sm:gap-8 hover:bg-white/75 active:bg-white transition-colors group cursor-pointer"
                      >
                        {/* Date badge column */}
                        <div className="flex flex-col items-start shrink-0">
                          <span
                            className={`font-serif italic text-[1.9rem] sm:text-5xl leading-[0.88] ${
                              isTerracotta ? 'text-[#c2553a]' : 'text-[#4f6d9a]'
                            }`}
                          >
                            {ev.datePrimary}
                          </span>
                          {ev.dateSecondary && (
                            <span className="text-[10px] sm:text-[11px] font-bold tracking-[0.18em] text-[#6b7280] mt-1 tabular-nums">
                              {ev.dateSecondary}
                            </span>
                          )}
                        </div>

                        {/* Title + subtitle column */}
                        <div className="min-w-0">
                          <h3 className="font-sans font-extrabold text-[1.12rem] sm:text-3xl tracking-[-0.03em] text-[#0e0e10] leading-tight group-hover:text-[#2563eb] transition-colors">
                            {ev.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-[#6b7280] mt-1 leading-snug">
                            {ev.subtitle}
                          </p>
                        </div>

                        {/* Circular outlined ↗ button column */}
                        <span
                          aria-hidden="true"
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-[#d1d5db] bg-white group-hover:bg-[#0e0e10] group-hover:text-white group-hover:border-[#0e0e10] flex items-center justify-center text-base sm:text-lg text-[#0e0e10] transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 justify-self-end"
                        >
                          &#8599;
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Bottom Caption Strip */}
                <div className="pt-5 border-t border-[#e5e7eb] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <p className="font-hand italic text-xl text-[#2563eb] leading-none">
                    tap any event for details
                  </p>
                  <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#6b7280]">
                    OPEN TO ALL CAMPUS CREATORS
                  </span>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>

      {/* Lightweight Events-scoped Detail Modal */}
      <UpcomingEventModal
        event={selectedUpcoming}
        onClose={() => setSelectedUpcoming(null)}
      />
    </section>
  );
}
