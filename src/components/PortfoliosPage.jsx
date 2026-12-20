import { motion } from 'framer-motion';
import { wingsData } from '../data/aarnaData';
import InkReveal from './motion/InkReveal';

const PORTFOLIO_FILTERS = [
  { id: 'All', label: 'All 8 Wings' },
  { id: 'Creative', label: 'Creative' },
  { id: 'Tech & Prod', label: 'Tech & Prod' },
  { id: 'Ops & Outreach', label: 'Ops & Outreach' },
];

export default function PortfoliosPage({
  activePortfolioFilter,
  setActivePortfolioFilter,
  highlightedWingId,
  onOpenMember,
  onInspectWing,
  onJumpToTeamWing,
  onNavigate,
}) {
  const filteredWings =
    activePortfolioFilter === 'All'
      ? wingsData
      : wingsData.filter((w) => w.group === activePortfolioFilter);

  return (
    <section
      id="page-portfolios"
      className="page-view-enter grid-ink text-paper pt-24 md:pt-32 pb-20 sm:pb-24 overflow-x-clip relative"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <p className="font-hand text-xl sm:text-2xl text-ochre leading-none mb-2">
          04 / club portfolios &amp; wings
        </p>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-9">
          <h1 className="font-sans font-extrabold uppercase text-[clamp(2.35rem,9.5vw,5.4rem)] leading-[0.9] tracking-[-0.045em] text-paper">
            Eight Portfolios.
            <span className="block font-serif italic font-normal normal-case tracking-[-0.02em] text-[1.12em] text-paper/95 mt-1">
              One Studio.
            </span>
          </h1>
          <p className="font-hand text-2xl text-vermilion leading-none md:pb-2">
            tap any wing to inspect its craft &#8599;
          </p>
        </div>

        {/* Category Filters with layoutId indicator */}
        <div id="portfolio-filter-bar" className="flex items-center gap-1.5 overflow-x-auto no-scrollbar mb-10 pb-1">
          {PORTFOLIO_FILTERS.map((f) => {
            const act = activePortfolioFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setActivePortfolioFilter(f.id)}
                className={`relative shrink-0 px-5 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  act
                    ? 'text-ink'
                    : 'text-paper/70 border border-white/14 bg-white/[0.04] hover:text-paper'
                }`}
              >
                {act && (
                  <motion.span
                    layoutId="portfolio-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-paper"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>

        {/* 8 Club Portfolio Cards */}
        <div id="portfolios-grid" className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredWings.map((w, idx) => {
            const isHighlighted = highlightedWingId === w.id;
            return (
              <InkReveal key={w.id} delay={(idx % 2) * 0.05}>
                <article
                  id={`pcard-${w.id}`}
                  className={`h-full surface-ink rounded-3xl p-6 flex flex-col justify-between gap-5 hover:border-white/30 transition-colors ${
                    isHighlighted ? 'rack-highlight' : ''
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-[0.16em] text-ochre tabular-nums">
                          {w.num} / {w.name}
                        </span>
                        <p className="text-sm text-ink-dark-muted mt-1">{w.subtitle}</p>
                      </div>
                      <span className="shrink-0 px-2.5 py-1 rounded-full bg-white/6 border border-white/12 text-[10px] font-semibold text-paper/75">
                        {w.group}
                      </span>
                    </div>

                    {/* Lead & Co-Lead Avatars */}
                    <div className="flex flex-wrap items-center gap-4 mt-6">
                      <button
                        type="button"
                        onClick={() => onOpenMember(w.id, 'lead')}
                        className="tactile flex items-center gap-2.5 text-left group cursor-pointer"
                      >
                        <img
                          src={w.lead.img}
                          alt={w.lead.name}
                          loading="lazy"
                          className="w-11 h-11 rounded-full object-cover border-2 border-vermilion"
                        />
                        <div>
                          <p className="text-xs font-semibold text-paper group-hover:text-vermilion transition-colors">
                            {w.lead.name}
                          </p>
                          <p className="text-[10px] font-semibold text-vermilion">Lead</p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenMember(w.id, 'colead')}
                        className="tactile flex items-center gap-2.5 text-left group cursor-pointer"
                      >
                        <img
                          src={w.coLead.img}
                          alt={w.coLead.name}
                          loading="lazy"
                          className="w-11 h-11 rounded-full object-cover border-2 border-cobalt"
                        />
                        <div>
                          <p className="text-xs font-semibold text-paper group-hover:text-ochre transition-colors">
                            {w.coLead.name}
                          </p>
                          <p className="text-[10px] font-semibold text-cobalt">Co-Lead</p>
                        </div>
                      </button>
                    </div>

                    {/* Deliverables */}
                    <div className="flex flex-wrap gap-1.5 mt-5">
                      {w.deliverables.map((d) => (
                        <span
                          key={d}
                          className="px-2.5 py-1 rounded-full bg-white/6 border border-white/10 text-[10px] font-medium text-paper/80"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => onInspectWing(w.id)}
                      className="text-xs font-semibold text-paper/75 hover:text-paper transition-colors cursor-pointer"
                    >
                      Inspect Wing &#8599;
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToTeamWing(w.id)}
                      className="px-4 py-2 rounded-full bg-paper text-ink hover:bg-vermilion hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      Meet Leads &amp; Team &#8599;
                    </button>
                  </div>
                </article>
              </InkReveal>
            );
          })}
        </div>

        {/* Closing Studio CTA Banner */}
        <InkReveal className="mt-14 rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-cobalt via-cobalt to-[#0E2457] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="text-center md:text-left">
            <h3 className="font-sans font-extrabold text-2xl sm:text-3xl tracking-[-0.03em] text-white">
              Ready to join one of AARNA&apos;s 8 wings?
            </h3>
            <p className="text-sm sm:text-base text-white/80 mt-1">
              Build your craft with us and ship real creative work.
            </p>
          </div>
          <a
            href="#team"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('team');
            }}
            className="shrink-0 px-7 py-3.5 rounded-full bg-paper text-ink hover:bg-ink hover:text-paper font-semibold text-sm shadow-xl transition-colors"
          >
            Explore Full Team &rarr;
          </a>
        </InkReveal>
      </div>
    </section>
  );
}
