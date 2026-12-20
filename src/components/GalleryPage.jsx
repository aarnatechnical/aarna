import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import InkReveal from './motion/InkReveal';

const GALLERY_FILTERS = [
  { id: 'All', label: 'All Moments' },
  { id: 'Studio Sprints', label: 'Studio Sprints' },
  { id: 'Design & UI', label: 'Design & UI' },
  { id: 'Production', label: 'Production' },
  { id: 'Events', label: 'Events' },
  { id: 'Behind the Scenes', label: 'Behind the Scenes' },
];

export default function GalleryPage({
  galleryItems,
  onAddGalleryPhotoRequest,
  onOpenLightbox,
  onJumpToPortfolioWing,
}) {
  const [activeGalleryFilter, setActiveGalleryFilter] = useState('All');
  const stripSectionRef = useRef(null);

  // Continuous scroll-driven dual filmstrips — WORKS ON ALL PHONES & DESKTOP!
  const { scrollYProgress } = useScroll({
    target: stripSectionRef,
    offset: ['start end', 'end start'],
  });
  const row1X = useTransform(scrollYProgress, [0, 1], ['0%', '-28%']);
  const row2X = useTransform(scrollYProgress, [0, 1], ['-28%', '0%']);

  const filtered = galleryItems
    .map((item, idx) => ({ ...item, origIdx: idx }))
    .filter((item) => activeGalleryFilter === 'All' || item.cat === activeGalleryFilter);

  const row1 = galleryItems.slice(0, 6);
  const row2 = galleryItems.slice(6, 12);

  const renderStripItem = (item, origIdx, keySuffix) => (
    <button
      key={`${item.title}-${origIdx}-${keySuffix}`}
      type="button"
      onClick={() => onOpenLightbox(origIdx)}
      className="tactile shrink-0 w-[62vw] sm:w-64 lg:w-72 aspect-[16/10] rounded-2xl overflow-hidden border border-white/12 relative group cursor-pointer"
    >
      <img
        src={item.img}
        alt={item.title}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent pointer-events-none" />
      <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-ink/75 backdrop-blur-sm text-[10px] font-semibold text-paper">
        {item.title}
      </span>
    </button>
  );

  return (
    <section id="page-gallery" className="page-view-enter">
      {/* Upper White Cotton-Paper Header */}
      <div className="grid-paper pt-24 md:pt-32 pb-10 sm:pb-12 overflow-x-clip relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <p className="font-hand text-xl sm:text-2xl text-cobalt leading-none mb-2">
            05 / visual archive
          </p>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <h1 className="font-sans font-extrabold uppercase text-[clamp(2.5rem,10vw,5.4rem)] leading-[0.9] tracking-[-0.045em] text-ink">
              Captured in
              <br />
              <span className="relative inline-block px-3 sm:px-4 py-0.5 border-[1.5px] border-cobalt bg-cobalt/[0.035] mt-2 font-serif italic font-normal normal-case tracking-[-0.02em] text-[1.08em]">
                <span className="bbox-handle -top-1.5 -left-1.5" />
                <span className="bbox-handle -top-1.5 -right-1.5" />
                <span className="bbox-handle -bottom-1.5 -left-1.5" />
                <span className="bbox-handle -bottom-1.5 -right-1.5" />
                Motion.
              </span>
            </h1>
            <button
              type="button"
              id="add-gallery-photo-btn"
              onClick={() => {
                setActiveGalleryFilter('All');
                onAddGalleryPhotoRequest();
              }}
              className="tactile self-start md:self-auto px-5 py-3 rounded-full bg-ink hover:bg-vermilion text-paper text-xs font-semibold flex items-center gap-2 shadow-lg transition-colors cursor-pointer"
            >
              <span>+ Add Photo</span>
            </button>
          </div>

          {/* Gallery Category Filters with layoutId pill */}
          <div id="gallery-filter-bar" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mt-9 pb-1">
            {GALLERY_FILTERS.map((f) => {
              const act = activeGalleryFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveGalleryFilter(f.id)}
                  className={`relative shrink-0 px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    act
                      ? 'text-paper'
                      : 'text-ink-muted bg-paper-soft border border-ink/8 hover:text-ink'
                  }`}
                >
                  {act && (
                    <motion.span
                      layoutId="gallery-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-ink"
                    />
                  )}
                  <span className="relative z-10">{f.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scroll-Driven Dual Kinetic Filmstrips (Obsidian Ink Cinema Lane — ALL VIEWPORTS!) */}
      <div
        ref={stripSectionRef}
        className="grid-ink text-paper py-12 sm:py-16 overflow-hidden border-y border-white/10"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-5 flex items-center justify-between gap-3">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-paper/60">
            Scroll-Driven Dual Filmstrip
          </span>
          <span className="font-hand text-lg text-ochre leading-none">
            keep scrolling to glide &#8600;
          </span>
        </div>

        {/* Row 1 — glides left on vertical scroll (duplicated for zero edge gaps) */}
        <div className="overflow-hidden mb-3.5 sm:mb-4">
          <motion.div
            id="filmstrip-1"
            style={{ x: row1X }}
            className="flex gap-3.5 sm:gap-4 w-max px-4 will-change-transform"
          >
            {row1.map((it, i) => renderStripItem(it, i, 'a'))}
            {row1.map((it, i) => renderStripItem(it, i, 'b'))}
          </motion.div>
        </div>

        {/* Row 2 — glides right on vertical scroll */}
        <div className="overflow-hidden">
          <motion.div
            id="filmstrip-2"
            style={{ x: row2X }}
            className="flex gap-3.5 sm:gap-4 w-max px-4 will-change-transform"
          >
            {row2.map((it, i) => renderStripItem(it, i + 6, 'a'))}
            {row2.map((it, i) => renderStripItem(it, i + 6, 'b'))}
          </motion.div>
        </div>
      </div>

      {/* Staggered White Cotton-Paper Masonry Wall */}
      <div className="grid-paper pt-14 sm:pt-16 pb-20 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div id="gallery-masonry" className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {filtered.map((item, idx) => (
              <InkReveal
                key={`${item.title}-${item.origIdx}`}
                delay={(idx % 3) * 0.05}
                className="break-inside-avoid"
              >
                <article className="rounded-2xl overflow-hidden bg-paper border border-ink/10 shadow-[0_10px_24px_rgba(14,14,16,0.04)] group">
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(item.origIdx)}
                    className="relative overflow-hidden cursor-pointer block w-full text-left"
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </button>
                  <div className="p-4 flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h4 className="font-sans font-bold text-sm text-ink truncate">{item.title}</h4>
                      <p className="text-[11px] text-ink-muted">{item.cat}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onJumpToPortfolioWing(item.wingId)}
                      className="shrink-0 px-2.5 py-1 rounded-full bg-paper-soft border border-ink/10 hover:bg-ink hover:text-paper text-[10px] font-semibold text-ink transition-colors cursor-pointer"
                    >
                      {item.wingName} &#8599;
                    </button>
                  </div>
                </article>
              </InkReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
