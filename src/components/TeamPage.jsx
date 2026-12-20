import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { teamGroupPhotoDefault } from '../data/aarnaData';
import {
  teamFilterOptions,
  teamSectionsData,
  totalTeamMembers,
} from '../data/teamData';
import TeamSectionCard from './TeamSectionCard';
import InkReveal from './motion/InkReveal';
import './TeamPage.css';

function MemberDetailSheet({ selection, onClose, onJumpToPortfolioWing }) {
  useEffect(() => {
    if (!selection) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selection, onClose]);

  const member = selection?.member;
  const section = selection?.section;
  const photoSrc = selection?.photoSrc;
  const displayName = member?.name || 'Name TBA';

  return (
    <AnimatePresence>
      {selection && member && section && (
        <motion.div
          key="tp-member-modal"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[105] bg-ink/72 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 32, opacity: 0, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="w-full sm:max-w-md rounded-t-[28px] sm:rounded-[28px] bg-ink text-paper border border-white/14 shadow-2xl overflow-hidden"
          >
            <div className="sm:hidden flex justify-center pt-3 pb-1" aria-hidden="true">
              <span className="w-10 h-1 rounded-full bg-white/25" />
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-16 h-16 shrink-0 rounded-2xl overflow-hidden border border-white/15 bg-[#f1f5f9] flex items-center justify-center text-[#94a3b8]">
                    {photoSrc ? (
                      <img
                        src={photoSrc}
                        alt={displayName}
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <svg className="w-10 h-10" viewBox="0 0 64 64" fill="currentColor" aria-hidden="true">
                        <circle cx="32" cy="24" r="12" />
                        <path d="M12 56c0-11 9-18 20-18s20 7 20 18v2H12v-2z" />
                      </svg>
                    )}
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-ochre tabular-nums">
                      {member.id}
                    </span>
                    <h3 className="font-sans font-bold text-xl text-paper leading-tight truncate">
                      {displayName}
                    </h3>
                    <p className="text-xs font-semibold text-[#60a5fa] mt-0.5 truncate">
                      {member.role}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close member details"
                  className="w-8 h-8 shrink-0 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-lg cursor-pointer"
                >
                  &times;
                </button>
              </div>

              <p className="text-sm text-ink-dark-muted leading-relaxed mb-5">
                {member.bio || `${member.role} in ${section.title}.`}
              </p>

              <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                <span className="text-xs font-semibold text-paper/75 truncate">
                  {section.title}
                </span>
                {section.portfolioId ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onJumpToPortfolioWing(section.portfolioId);
                    }}
                    className="shrink-0 px-4 py-2 rounded-full bg-[#2563eb] hover:bg-vermilion text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Wing Portfolio &rarr;
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onClose}
                    className="shrink-0 px-4 py-2 rounded-full border border-white/20 hover:bg-white/10 text-paper font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function TeamPage({
  activeTeamFilter,
  setActiveTeamFilter,
  highlightedWingId,
  photoOverrides,
  onUploadRequest,
  onJumpToPortfolioWing,
  onOpenApply,
}) {
  const [selectedMember, setSelectedMember] = useState(null);

  const hasValidFilter =
    activeTeamFilter === 'All' ||
    teamSectionsData.some((s) => s.id === activeTeamFilter);
  const effectiveFilter = hasValidFilter ? activeTeamFilter : 'All';

  const visibleSections =
    effectiveFilter === 'All'
      ? teamSectionsData
      : teamSectionsData.filter((s) => s.id === effectiveFilter);

  const handleFilterSelect = (filterId) => {
    setActiveTeamFilter(filterId);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleSelectMember = (section, member, photoSrc) => {
    setSelectedMember({ section, member, photoSrc });
  };

  const handleRightLinkClick = (section) => {
    if (section.rightLinkType === 'faculty') {
      const m = section.members[0];
      const photoId = m.legacyPhotoKey || `tp-photo-${section.id}-${m.id.replace(/\D+/g, '')}`;
      setSelectedMember({
        section,
        member: m,
        photoSrc: photoOverrides?.[photoId] || m.photoUrl,
      });
      return;
    }

    if (section.portfolioId) {
      onJumpToPortfolioWing(section.portfolioId);
      return;
    }

    window.location.hash = 'portfolios';
  };

  const groupPhoto = photoOverrides?.['team-group-photo'] || teamGroupPhotoDefault;
  const wingCount = teamSectionsData.filter((s) => s.eyebrow.includes('PORTFOLIO WING')).length;

  return (
    <section id="page-team">
      {/* UPPER CRISP OFF-WHITE ARCHITECTURAL GRID CANVAS (#fcfcfd, 28px × 28px #e9edf2) */}
      <div className="tp-canvas pt-24 md:pt-32 pb-20 sm:pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          {/* Hero Section */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-4xl">
              <p className="font-hand italic text-xl sm:text-2xl text-[#2563eb] leading-none mb-2.5">
                02 / club team &amp; 8 wings
              </p>

              <h1 className="font-sans font-extrabold uppercase text-[clamp(2.3rem,8.4vw,5.25rem)] leading-[0.95] tracking-[-0.045em] text-[#0e0e10] flex flex-wrap items-center gap-x-3 gap-y-3">
                <span>THE</span>
                <span className="tp-figma-box">
                  <span className="tp-figma-handle -top-1 -left-1" aria-hidden="true" />
                  <span className="tp-figma-handle -top-1 -right-1" aria-hidden="true" />
                  <span className="tp-figma-handle -bottom-1 -left-1" aria-hidden="true" />
                  <span className="tp-figma-handle -bottom-1 -right-1" aria-hidden="true" />
                  CREATORS
                </span>
              </h1>

              <p className="font-serif italic text-[clamp(2.15rem,7.2vw,4.5rem)] leading-[1] text-[#0e0e10] mt-3 sm:mt-4">
                turning Passion into Profits.
              </p>
            </div>

            <div className="flex items-end gap-2 lg:pb-2 self-start lg:self-end">
              <p className="font-hand italic text-xl sm:text-2xl text-[#b84a39] leading-tight">
                1 Faculty Coordinator + 3 Core + 42 Wing Members
              </p>
              <svg
                className="w-6 h-6 text-[#b84a39] shrink-0 mb-0.5"
                viewBox="0 0 28 28"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6 5 C 16 7, 20 14, 19 22"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <path
                  d="M14 18 L 19 23 L 23 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Filter Pill Bar (single horizontally scrollable row on mobile, wrapping on desktop) */}
          <div
            id="team-filter-dock"
            className="tp-filter-bar mt-8 sm:mt-10"
            role="tablist"
            aria-label="Filter team sections"
          >
            {teamFilterOptions.map((pill) => {
              const isAct = pill.id === effectiveFilter;
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={isAct}
                  onClick={() => handleFilterSelect(pill.id)}
                  className={`tp-filter-pill ${isAct ? 'is-active' : ''}`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>

          {/* Full-Width Stacked Team Cards (10 Sections, 46 Members) */}
          <div
            id="team-racks-container"
            className="mt-8 sm:mt-10 flex flex-col gap-7 sm:gap-10"
          >
            {visibleSections.map((section) => (
              <TeamSectionCard
                key={section.id}
                section={section}
                isHighlighted={highlightedWingId === section.id}
                photoOverrides={photoOverrides}
                onUploadRequest={onUploadRequest}
                onSelectMember={handleSelectMember}
                onRightLinkClick={handleRightLinkClick}
              />
            ))}
          </div>
        </div>
      </div>

      {/* LOWER OBSIDIAN INK SECTION (preserves navbar dark-theme scroll trigger & group photo!) */}
      <div className="grid-ink text-paper pt-20 sm:pt-24 pb-20 relative overflow-x-clip">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <InkReveal className="mb-14 sm:mb-16">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-ochre mb-1.5">
                  The Complete Crew &bull; Cohort 2026
                </p>
                <h2 className="font-sans font-extrabold text-3xl sm:text-5xl tracking-[-0.04em] leading-[0.95] text-paper">
                  One Frame.{' '}
                  <span className="font-serif italic font-normal text-[1.1em]">
                    All {wingCount} Wings.
                  </span>
                </h2>
              </div>
              <p className="font-hand text-2xl text-paper/75 leading-none">
                swap in our real group photo anytime &#8600;
              </p>
            </div>

            <div className="photo-slot relative rounded-[24px] sm:rounded-[28px] overflow-hidden border border-white/14 bg-white/5 aspect-[16/10] sm:aspect-[21/9] group shadow-2xl">
              <img
                id="team-group-photo"
                src={groupPhoto}
                alt="Full AARNA Creative Collective Team"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-paper/70">
                    AARNA College Creative Studio
                  </p>
                  <p className="font-serif italic text-xl sm:text-3xl text-paper leading-tight">
                    {totalTeamMembers} creators building across campus.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onUploadRequest('team-group-photo')}
                  className="px-4 py-2 rounded-full bg-paper/92 hover:bg-vermilion hover:text-white text-ink text-xs font-semibold transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                    <circle cx="12" cy="13" r="4" />
                  </svg>
                  Upload Team Photo
                </button>
              </div>
            </div>
          </InkReveal>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-vermilion">
                Club Directory Matrix
              </p>
              <h3 className="font-sans font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-paper mt-1">
                Find Your Wing at AARNA
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenApply}
              className="px-6 py-3 rounded-full bg-vermilion hover:bg-paper hover:text-ink text-white font-semibold text-sm self-start sm:self-auto transition-colors cursor-pointer"
            >
              Apply to Join a Wing &rarr;
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-white/12 rounded-2xl overflow-hidden">
            {[
              { val: String(teamSectionsData.length).padStart(2, '0'), label: 'Team Sections', color: 'text-paper' },
              { val: String(wingCount).padStart(2, '0'), label: 'Portfolio Wings', color: 'text-ochre' },
              { val: String(totalTeamMembers), label: 'Total Members', color: 'text-vermilion' },
              { val: '100%', label: 'Student-Led Studio', color: 'text-emerald' },
            ].map((s) => (
              <div key={s.label} className="p-6 border-r border-b border-white/12 bg-white/[0.02]">
                <p className={`font-serif italic text-4xl sm:text-5xl leading-none tabular-nums ${s.color}`}>
                  {s.val}
                </p>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-dark-muted mt-2">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team-page-scoped member detail modal (covers all #001 – #046 without modifying Modals.jsx) */}
      <MemberDetailSheet
        selection={selectedMember}
        onClose={() => setSelectedMember(null)}
        onJumpToPortfolioWing={onJumpToPortfolioWing}
      />
    </section>
  );
}
