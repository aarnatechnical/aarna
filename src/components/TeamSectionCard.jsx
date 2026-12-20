import { useCallback, useEffect, useRef, useState } from 'react';
import LanyardBadge from './LanyardBadge';

const MOBILE_QUERY = '(max-width: 768px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';

export default function TeamSectionCard({
  section,
  isHighlighted,
  photoOverrides,
  onUploadRequest,
  onSelectMember,
  onRightLinkClick,
}) {
  const outerRef = useRef(null);
  const cardRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const metricsRef = useRef({
    isMobile: false,
    reducedMotion: false,
    stickyTop: 86,
    maxScrollX: 0,
    scrollDistance: 0,
    scrollable: false,
    visibleCount: section.members.length,
    totalSteps: Math.max(1, section.members.length - 1),
  });

  const memberCount = section.members.length;
  const isSingle = memberCount <= 1;

  const [uiState, setUiState] = useState({
    isMobile: false,
    reducedMotion: false,
    scrollable: false,
    outerHeight: 'auto',
    currentMember: 1,
    filledSegments: isSingle ? 1 : Math.min(memberCount, 3),
    canPrev: false,
    canNext: memberCount > 1,
  });

  const applyProgress = useCallback(() => {
    const m = metricsRef.current;
    const outer = outerRef.current;
    const track = trackRef.current;
    if (!outer || !track || isSingle) return;

    if (!m.scrollable) {
      if (!m.reducedMotion) {
        track.style.transform = 'translate3d(0, 0, 0)';
      }
      return;
    }

    const rect = outer.getBoundingClientRect();
    const raw = (m.stickyTop - rect.top) / m.scrollDistance;
    const progress = Math.min(1, Math.max(0, raw));

    if (m.isMobile) {
      // Percentage transform keeps slide i centered with ZERO neighbor peeking at every stop
      const pct = progress * (memberCount - 1) * 100;
      track.style.transform = `translate3d(-${pct}%, 0, 0)`;
      const currentIdx = Math.min(memberCount - 1, Math.max(0, Math.round(progress * (memberCount - 1))));
      const nextCurrent = currentIdx + 1;
      setUiState((prev) =>
        prev.currentMember === nextCurrent &&
        prev.filledSegments === nextCurrent &&
        prev.canPrev === (currentIdx > 0) &&
        prev.canNext === (currentIdx < memberCount - 1)
          ? prev
          : {
              ...prev,
              currentMember: nextCurrent,
              filledSegments: nextCurrent,
              canPrev: currentIdx > 0,
              canNext: currentIdx < memberCount - 1,
            }
      );
    } else {
      const tx = progress * m.maxScrollX;
      track.style.transform = `translate3d(-${tx}px, 0, 0)`;
      const filled = Math.min(
        memberCount,
        Math.max(m.visibleCount, Math.round(m.visibleCount + progress * (memberCount - m.visibleCount)))
      );
      const currentIdx = Math.min(memberCount - 1, Math.max(0, Math.round(progress * m.totalSteps)));
      setUiState((prev) =>
        prev.currentMember === currentIdx + 1 &&
        prev.filledSegments === filled &&
        prev.canPrev === (progress > 0.02) &&
        prev.canNext === (progress < 0.98)
          ? prev
          : {
              ...prev,
              currentMember: currentIdx + 1,
              filledSegments: filled,
              canPrev: progress > 0.02,
              canNext: progress < 0.98,
            }
      );
    }
  }, [isSingle, memberCount]);

  useEffect(() => {
    if (isSingle) return undefined;

    let rafId = 0;

    const measure = () => {
      const card = cardRef.current;
      const viewport = viewportRef.current;
      const track = trackRef.current;
      if (!card || !viewport || !track) return;

      const isMobile = window.matchMedia(MOBILE_QUERY).matches;
      const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY).matches;
      const stickyTop = isMobile ? 70 : 86;
      const vh = window.innerHeight;
      const viewportWidth = viewport.clientWidth;
      const cardHeight = card.offsetHeight;

      if (isMobile) {
        const totalSteps = memberCount - 1;
        const maxScrollX = totalSteps * viewportWidth;
        const scrollable = !reducedMotion && totalSteps > 0;
        const scrollDistance = scrollable ? Math.round(totalSteps * vh * 0.5) : 0;
        const nextOuterHeight = scrollable ? `${cardHeight + scrollDistance}px` : 'auto';

        metricsRef.current = {
          isMobile: true,
          reducedMotion,
          stickyTop,
          maxScrollX,
          scrollDistance,
          scrollable,
          visibleCount: 1,
          totalSteps,
        };

        setUiState((prev) => {
          if (
            prev.isMobile === true &&
            prev.reducedMotion === reducedMotion &&
            prev.scrollable === scrollable &&
            prev.outerHeight === nextOuterHeight
          ) {
            return prev;
          }
          return {
            ...prev,
            isMobile: true,
            reducedMotion,
            scrollable,
            outerHeight: nextOuterHeight,
            currentMember: reducedMotion ? prev.currentMember : 1,
            filledSegments: reducedMotion ? prev.filledSegments : 1,
            canPrev: reducedMotion ? prev.canPrev : false,
            canNext: memberCount > 1,
          };
        });
      } else {
        // Reset transform temporarily to measure true intrinsic scroll width
        const prevTransform = track.style.transform;
        track.style.transform = 'translate3d(0, 0, 0)';
        const rawOverflow = Math.max(0, track.scrollWidth - viewportWidth);
        track.style.transform = prevTransform;

        const approxSlotWidth = section.id === 'core' ? 270 : 288;
        const visibleCount = Math.min(memberCount, Math.max(1, Math.floor((viewportWidth + 8) / approxSlotWidth)));
        const scrollable = !reducedMotion && rawOverflow > 10;
        const totalSteps = Math.max(1, memberCount - visibleCount);
        const scrollDistance = scrollable
          ? Math.max(Math.round(vh * 0.48), Math.round(rawOverflow * 1.15))
          : 0;
        const nextOuterHeight = scrollable ? `${cardHeight + scrollDistance}px` : 'auto';

        metricsRef.current = {
          isMobile: false,
          reducedMotion,
          stickyTop,
          maxScrollX: rawOverflow,
          scrollDistance,
          scrollable,
          visibleCount,
          totalSteps,
        };

        setUiState((prev) => {
          if (
            prev.isMobile === false &&
            prev.reducedMotion === reducedMotion &&
            prev.scrollable === scrollable &&
            prev.outerHeight === nextOuterHeight &&
            prev.filledSegments >= (scrollable ? visibleCount : memberCount)
          ) {
            return prev;
          }
          return {
            ...prev,
            isMobile: false,
            reducedMotion,
            scrollable,
            outerHeight: nextOuterHeight,
            filledSegments: scrollable ? visibleCount : memberCount,
            canPrev: false,
            canNext: scrollable,
          };
        });
      }

      applyProgress();
    };

    const scheduleProgress = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        applyProgress();
      });
    };

    const handleNativeScroll = () => {
      const m = metricsRef.current;
      const viewport = viewportRef.current;
      if (!m.reducedMotion || !viewport || !m.isMobile) return;
      const idx = Math.min(
        memberCount - 1,
        Math.max(0, Math.round(viewport.scrollLeft / Math.max(1, viewport.clientWidth)))
      );
      setUiState((prev) =>
        prev.currentMember === idx + 1 && prev.filledSegments === idx + 1
          ? prev
          : {
              ...prev,
              currentMember: idx + 1,
              filledSegments: idx + 1,
              canPrev: idx > 0,
              canNext: idx < memberCount - 1,
            }
      );
    };

    // Wait a tick for initial layout/fonts before measuring
    const initTimer = window.setTimeout(measure, 40);
    const viewport = viewportRef.current;
    const ro = typeof ResizeObserver !== 'undefined' && viewport
      ? new ResizeObserver(() => {
          measure();
        })
      : null;
    if (ro && viewport) ro.observe(viewport);

    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    if (viewport) viewport.addEventListener('scroll', handleNativeScroll, { passive: true });

    return () => {
      window.clearTimeout(initTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      window.removeEventListener('scroll', scheduleProgress);
      window.removeEventListener('resize', measure);
      if (viewport) viewport.removeEventListener('scroll', handleNativeScroll);
    };
  }, [applyProgress, isSingle, memberCount, section.id]);

  const handleStep = (delta) => {
    const m = metricsRef.current;
    const outer = outerRef.current;
    const viewport = viewportRef.current;
    if (!outer || !viewport) return;

    if (m.reducedMotion) {
      if (m.isMobile) {
        const targetIdx = Math.min(memberCount - 1, Math.max(0, uiState.currentMember - 1 + delta));
        viewport.scrollTo({ left: targetIdx * viewport.clientWidth, behavior: 'auto' });
      } else {
        viewport.scrollBy({ left: delta * 288, behavior: 'auto' });
      }
      return;
    }

    if (!m.scrollable) return;

    const rect = outer.getBoundingClientRect();
    const wrapperTop = window.scrollY + rect.top - m.stickyTop;
    const curProgress = Math.min(1, Math.max(0, (m.stickyTop - rect.top) / m.scrollDistance));
    const curStep = Math.round(curProgress * m.totalSteps);
    const targetStep = Math.min(m.totalSteps, Math.max(0, curStep + delta));
    const targetY = wrapperTop + (targetStep / m.totalSteps) * m.scrollDistance;

    window.scrollTo({ top: targetY, behavior: 'smooth' });
  };

  const showFooter = !isSingle;
  const showDesktopStepBtns = !isSingle && (uiState.scrollable || (uiState.reducedMotion && memberCount > 3));
  const useNativeScroll = uiState.reducedMotion && !isSingle;
  const isCenteredTrack = isSingle || (!uiState.isMobile && !uiState.scrollable && !useNativeScroll);

  return (
    <div
      ref={outerRef}
      id={`rack-${section.id}`}
      className="tp-section-outer"
      style={{ height: uiState.scrollable ? uiState.outerHeight : 'auto' }}
    >
      <div
        ref={cardRef}
        className={`tp-section-card ${uiState.scrollable ? 'is-sticky' : ''} ${
          isHighlighted ? 'is-highlighted' : ''
        }`}
      >
        {/* Full-Width Card Header Row (always cleanly above badge viewport!) */}
        <div className="tp-card-header">
          <div className="min-w-0">
            <p className="tp-eyebrow tabular-nums">{section.eyebrow}</p>
            <h2 className="tp-card-title">{section.title}</h2>
            {section.subtitle && (
              <p className="tp-card-subtitle">{section.subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0 pt-0.5">
            {showDesktopStepBtns && !uiState.isMobile && (
              <div className="hidden md:flex items-center gap-1.5 mr-1">
                <button
                  type="button"
                  onClick={() => handleStep(-1)}
                  disabled={!uiState.canPrev}
                  aria-label={`Previous ${section.title} member`}
                  className="tp-step-btn"
                >
                  &larr;
                </button>
                <button
                  type="button"
                  onClick={() => handleStep(1)}
                  disabled={!uiState.canNext}
                  aria-label={`Next ${section.title} member`}
                  className="tp-step-btn"
                >
                  &rarr;
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => onRightLinkClick(section)}
              className="tp-right-link"
            >
              <span>{section.rightLinkLabel}</span>
              <span aria-hidden="true">&#8250;</span>
            </button>
          </div>
        </div>

        {/* Clipped Horizontal Badge Viewport */}
        <div
          ref={viewportRef}
          className={`tp-viewport ${useNativeScroll ? 'is-native-scroll' : ''}`}
        >
          <div
            ref={trackRef}
            className={`tp-track ${isCenteredTrack ? 'is-centered' : ''} ${
              section.id === 'core' ? 'is-core' : ''
            }`}
          >
            {section.members.map((member, idx) => {
              const photoId = member.legacyPhotoKey || `tp-photo-${section.id}-${member.id.replace(/\D+/g, '')}`;
              const photoSrc = photoOverrides?.[photoId] || member.photoUrl;

              return (
                <div
                  key={member.id}
                  className={`tp-slide ${isSingle ? 'is-single' : ''}`}
                >
                  <LanyardBadge
                    member={member}
                    index={idx}
                    photoId={photoId}
                    photoSrc={photoSrc}
                    onSelect={(m, src) => onSelectMember(section, m, src)}
                    onUploadRequest={onUploadRequest}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Segmented Progress Bar + Dynamic Caption (omitted on Faculty Coordinator) */}
        {showFooter && (
          <div className="tp-card-footer">
            <div
              className="tp-segments"
              style={{ gridTemplateColumns: `repeat(${memberCount}, minmax(0, 1fr))` }}
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={memberCount}
              aria-valuenow={uiState.isMobile ? uiState.currentMember : uiState.filledSegments}
              aria-label={`${section.title} member progress`}
            >
              {section.members.map((m, i) => (
                <span
                  key={m.id}
                  className={`tp-segment ${i < uiState.filledSegments ? 'is-filled' : ''}`}
                />
              ))}
            </div>

            {/* Mobile caption & subtle accessible prev/next tap controls */}
            <div className="mt-2.5 flex md:hidden items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleStep(-1)}
                disabled={!uiState.canPrev}
                aria-label={`Previous ${section.title} member`}
                className="tp-step-btn shrink-0"
              >
                &larr;
              </button>
              <p className="text-[11px] font-semibold text-[#6b7280] text-center leading-tight tabular-nums">
                {uiState.currentMember} / {memberCount}
                <span className="mx-1.5 text-[#cbd5e1]">&bull;</span>
                {uiState.reducedMotion
                  ? 'Tap arrows to browse'
                  : uiState.currentMember < memberCount
                    ? '↓ Scroll down to reveal next member'
                    : 'All members revealed'}
              </p>
              <button
                type="button"
                onClick={() => handleStep(1)}
                disabled={!uiState.canNext}
                aria-label={`Next ${section.title} member`}
                className="tp-step-btn shrink-0"
              >
                &rarr;
              </button>
            </div>

            {/* Desktop caption */}
            <p className="hidden md:block mt-2.5 text-[11px] font-semibold text-[#6b7280] text-center leading-tight">
              {uiState.scrollable
                ? `← Scroll horizontally to reveal all ${memberCount} members →`
                : `Showing all ${memberCount} members`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
