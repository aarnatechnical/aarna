import { useState } from 'react';
import { motion } from 'framer-motion';
import { pastEventsData, upcomingEventsData } from '../data/aarnaData';
import { artAssetSlots } from '../data/artAssets';
import FloatingArtStage from './motion/FloatingArtStage';
import InkReveal from './motion/InkReveal';
import ScrollInkThread from './motion/ScrollInkThread';

const ACCENT_MAP = {
  vermilion: { text: 'text-vermilion', dot: 'bg-vermilion', hover: 'hover:border-vermilion/50' },
  cobalt: { text: 'text-cobalt', dot: 'bg-cobalt', hover: 'hover:border-cobalt/50' },
  ochre: { text: 'text-ochre', dot: 'bg-ochre', hover: 'hover:border-ochre/50' },
};

export default function EventsPage({
  photoOverrides,
  onUploadRequest,
  onOpenEvent,
  onOpenRecap,
}) {
  const [activeTab, setActiveTab] = useState('upcoming');

  const scrollToUpcoming = () => {
    setActiveTab('upcoming');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToPast = () => {
    setActiveTab('past');
    document.getElementById('past-events-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="page-events" className="page-view-enter">
      {/* UPPER WHITE COTTON-PAPER EXHIBITION SCHEDULE (NO RSVP, NO SEATS LEFT) */}
      <div className="grid-paper pt-24 md:pt-32 pb-20 sm:pb-24 overflow-x-clip relative">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 sm:pb-10 border-b border-ink/10">
            <div className="relative">
              <p className="font-hand text-xl sm:text-2xl text-vermilion leading-none mb-2">
                03 / studio calendar &amp; sprints
              </p>
              <h1 className="font-sans font-extrabold uppercase text-[clamp(2.5rem,10vw,5.4rem)] leading-[0.88] tracking-[-0.045em] text-ink">
                Upcoming{' '}
                <span className="block sm:inline font-serif italic font-normal normal-case tracking-[-0.02em] text-[1.1em]">
                  Events.
                </span>
              </h1>
            </div>

            <div className="flex items-center gap-4">
              {/* Painterly stamp slot (tap to morph) */}
              <div className="hidden md:block w-28 lg:w-32 shrink-0">
                <FloatingArtStage slot={artAssetSlots.eventsStamp} parallaxRange={18} />
              </div>

              {/* Clean sliding tab toggle */}
              <div className="inline-flex items-center p-1 rounded-full bg-paper-soft border border-ink/10">
                {[
                  { id: 'upcoming', label: 'Upcoming · 03', action: scrollToUpcoming },
                  { id: 'past', label: 'Archive · 06', action: scrollToPast },
                ].map((tab) => {
                  const isAct = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      id={`ev-tab-${tab.id}`}
                      onClick={tab.action}
                      className={`relative px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        isAct ? 'text-paper' : 'text-ink-muted hover:text-ink'
                      }`}
                    >
                      {isAct && (
                        <motion.span
                          layoutId="events-tab-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-ink"
                        />
                      )}
                      <span className="relative z-10">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Editorial Exhibition Schedule Rows + Scroll Ink Thread */}
          <div className="relative pl-0 sm:pl-12 mt-4">
            <ScrollInkThread
              strokeColor="#E03E2D"
              className="hidden sm:block absolute left-1 top-6 bottom-6 w-7"
            />

            <div className="divide-y divide-ink/12">
              {upcomingEventsData.map((ev, idx) => {
                const accent = ACCENT_MAP[ev.accent] || ACCENT_MAP.vermilion;
                return (
                  <InkReveal key={ev.id} delay={idx * 0.06}>
                    <button
                      type="button"
                      onClick={() => onOpenEvent(ev.id)}
                      className={`w-full text-left py-7 sm:py-9 px-1 sm:px-4 -mx-1 sm:-mx-4 rounded-2xl flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 hover:bg-paper-soft active:bg-paper-soft transition-colors group cursor-pointer ${accent.hover}`}
                    >
                      {/* Monumental Date Column */}
                      <div className="flex sm:flex-col items-baseline sm:items-start gap-2.5 sm:gap-0 shrink-0 sm:w-24">
                        <span className={`font-serif italic text-5xl sm:text-6xl leading-[0.86] tabular-nums ${accent.text}`}>
                          {ev.day}
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-ink-muted sm:mt-1.5">
                          {ev.month} 2026
                        </span>
                      </div>

                      {/* Event Info Column */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                          <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-ink-muted">
                            {ev.format} &middot; {ev.wing}
                          </span>
                        </div>
                        <h2 className="font-sans font-extrabold text-xl sm:text-3xl tracking-[-0.03em] text-ink leading-tight group-hover:text-cobalt transition-colors">
                          {ev.title}
                        </h2>
                        <p className="text-xs sm:text-sm text-ink-muted mt-1.5 leading-relaxed">
                          {ev.desc}
                        </p>
                        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[11px] font-semibold text-ink/75">
                          <span>{ev.time}</span>
                          <span className="text-ink/25">&bull;</span>
                          <span>{ev.venue}</span>
                        </div>
                      </div>

                      {/* Minimal Details Arrow Cue (NO RSVP button!) */}
                      <div className="flex items-center justify-between sm:justify-end gap-2 shrink-0 pt-2 sm:pt-0">
                        <span className="sm:hidden text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                          View details
                        </span>
                        <span className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-ink/15 bg-paper group-hover:bg-ink group-hover:text-paper group-hover:border-ink flex items-center justify-center text-base transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                          &#8599;
                        </span>
                      </div>
                    </button>
                  </InkReveal>
                );
              })}
            </div>

            <div className="mt-6 pt-5 border-t border-ink/10 flex flex-wrap items-center justify-between gap-2">
              <p className="font-hand text-xl text-cobalt leading-none">
                tap any event for time, venue &amp; full details
              </p>
              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                Open to all campus creators
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER TONAL WHITE SECTION: 35mm PAST EVENTS ARCHIVE */}
      <div
        id="past-events-section"
        className="grid-paper-soft border-t border-ink/10 pt-20 sm:pt-24 pb-20 sm:pb-24 relative overflow-x-clip"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <InkReveal className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-10 sm:mb-12">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-muted mb-2">
                Archive // 06 Past Sessions
              </p>
              <h2 className="font-sans font-extrabold uppercase text-3xl sm:text-5xl tracking-[-0.04em] leading-[0.92] text-ink">
                Past Events{' '}
                <span className="font-serif italic font-normal normal-case text-[1.12em]">
                  Archive.
                </span>
              </h2>
            </div>
            <p className="font-hand text-2xl text-vermilion leading-none">
              recaps &amp; workshop moments &#8600;
            </p>
          </InkReveal>

          <div id="past-events-grid" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pastEventsData.map((ev, idx) => {
              const photoId = `past-ev-img-${idx}`;
              const imgSrc = photoOverrides[photoId] || ev.img;

              return (
                <InkReveal key={ev.title} delay={(idx % 3) * 0.06}>
                  <article className="photo-slot tactile h-full rounded-2xl bg-paper border border-ink/10 p-3 flex flex-col justify-between shadow-[0_10px_24px_rgba(14,14,16,0.04)] group">
                    <div>
                      <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-paper-soft">
                        <img
                          id={photoId}
                          src={imgSrc}
                          alt={ev.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          onError={(e) => {
                            e.currentTarget.style.opacity = '0';
                          }}
                        />
                        <span className="absolute top-2.5 left-2.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-paper bg-ink/75 backdrop-blur-sm px-2 py-0.5 rounded-full tabular-nums">
                          35mm // 0{idx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUploadRequest(photoId)}
                          title="Upload event photo"
                          className="photo-upload-btn absolute bottom-2 right-2 w-8 h-8 rounded-full bg-ink/85 text-white flex items-center justify-center hover:bg-cobalt z-20"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                            <circle cx="12" cy="13" r="4" />
                          </svg>
                        </button>
                      </div>

                      <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-muted mt-3.5 px-1">
                        {ev.meta}
                      </p>
                      <h3 className="font-sans font-bold text-base sm:text-lg tracking-[-0.02em] text-ink mt-1 px-1 leading-snug">
                        {ev.title}
                      </h3>
                    </div>

                    <div className="pt-4 mt-4 border-t border-ink/8 px-1">
                      <button
                        type="button"
                        onClick={() => onOpenRecap(idx)}
                        className="w-full py-2 rounded-full border border-ink/12 bg-paper-soft hover:bg-ink hover:text-paper hover:border-ink text-ink text-xs font-semibold transition-colors cursor-pointer"
                      >
                        View Recap &#8599;
                      </button>
                    </div>
                  </article>
                </InkReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
