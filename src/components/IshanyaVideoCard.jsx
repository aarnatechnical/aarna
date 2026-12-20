import { useCallback, useEffect, useRef, useState } from 'react';

const FALLBACK_REEL_DURATION_MS = 14000;

export default function IshanyaVideoCard({ event }) {
  const hasVideo = Boolean(event.videoSrc);
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const simElapsedRef = useRef(0);
  const simLastTsRef = useRef(0);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0); // 0..100
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync with browser fullscreen state
  useEffect(() => {
    const onFsChange = () => {
      const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
      setIsFullscreen(Boolean(fsEl && (fsEl === cardRef.current || fsEl === videoRef.current)));
    };
    document.addEventListener('fullscreenchange', onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
      document.removeEventListener('webkitfullscreenchange', onFsChange);
    };
  }, []);

  // Simulated clean cinematic canvas progress loop ONLY when videoSrc is empty
  useEffect(() => {
    if (hasVideo || !isPlaying) {
      simLastTsRef.current = 0;
      return undefined;
    }

    let rafId = 0;
    const tick = (ts) => {
      if (!simLastTsRef.current) simLastTsRef.current = ts;
      const dt = ts - simLastTsRef.current;
      simLastTsRef.current = ts;
      simElapsedRef.current = (simElapsedRef.current + dt) % FALLBACK_REEL_DURATION_MS;
      setProgress((simElapsedRef.current / FALLBACK_REEL_DURATION_MS) * 100);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [hasVideo, isPlaying]);

  const togglePlay = useCallback(() => {
    if (!hasVideo) {
      setIsPlaying((prev) => !prev);
      return;
    }
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) {
      v.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      v.pause();
    }
  }, [hasVideo]);

  const toggleMute = useCallback(() => {
    if (!hasVideo) {
      setIsMuted((prev) => !prev);
      return;
    }
    const v = videoRef.current;
    if (!v) return;
    const next = !v.muted;
    v.muted = next;
    setIsMuted(next);
  }, [hasVideo]);

  const handleScrub = useCallback(
    (e) => {
      const pct = Number(e.target.value);
      setProgress(pct);

      if (!hasVideo) {
        simElapsedRef.current = (pct / 100) * FALLBACK_REEL_DURATION_MS;
        return;
      }

      const v = videoRef.current;
      if (v && Number.isFinite(v.duration) && v.duration > 0) {
        v.currentTime = (pct / 100) * v.duration;
      }
    },
    [hasVideo]
  );

  const toggleFullscreen = useCallback(() => {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (fsEl) {
      if (document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      } else if (document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      return;
    }

    const card = cardRef.current;
    if (card?.requestFullscreen) {
      card.requestFullscreen().catch(() => {});
    } else if (card?.webkitRequestFullscreen) {
      card.webkitRequestFullscreen();
    } else if (hasVideo && videoRef.current?.webkitEnterFullscreen) {
      videoRef.current.webkitEnterFullscreen();
    }
  }, [hasVideo]);

  return (
    <article
      ref={cardRef}
      id="event-ishanya"
      aria-label="Ishanya glimpse film player"
      onClick={togglePlay}
      className="ep-showcase-card cursor-pointer select-none"
    >
      {/* Real HTML5 <video> element (always present with exact mobile attributes) */}
      <video
        ref={videoRef}
        src={event.videoSrc || undefined}
        poster={event.posterSrc || undefined}
        playsInline
        preload="metadata"
        muted={isMuted}
        loop
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onVolumeChange={(e) => setIsMuted(e.currentTarget.muted)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration > 0) {
            setProgress((v.currentTime / v.duration) * 100);
          }
        }}
        className={`absolute inset-0 w-full h-full object-cover ${
          hasVideo ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Clean dark cinematic canvas fallback ONLY when videoSrc is empty */}
      {!hasVideo && (
        <div
          className="absolute inset-0 overflow-hidden"
          style={{
            background: 'radial-gradient(circle at 50% 48%, #1a1720 0%, #0d0d11 58%, #070709 100%)',
          }}
          aria-hidden="true"
        >
          <div
            className={`ep-cinema-glow absolute -inset-[20%] ${isPlaying ? '' : 'is-paused'}`}
            style={{
              background:
                'radial-gradient(circle at 38% 42%, rgba(224,62,45,0.22) 0%, transparent 42%), radial-gradient(circle at 66% 60%, rgba(37,99,235,0.2) 0%, transparent 46%)',
            }}
          />
          <div className="ep-placeholder-grid absolute inset-0 opacity-60" />
          {/* Minimal film aperture lines */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-[74%] h-[62%] max-w-2xl border border-white/10 rounded-xl relative">
              <span className="absolute -top-px left-6 w-12 h-px bg-white/30" />
              <span className="absolute -bottom-px right-6 w-12 h-px bg-white/30" />
            </div>
          </div>
        </div>
      )}

      {/* Subtle Top & Bottom Dark Legibility Gradients */}
      <div className="ep-overlay-top" aria-hidden="true" />
      <div className="ep-overlay-bottom" aria-hidden="true" />

      {/* TOP-LEFT OVERLAY: Pulsing red dot GLIMPSE FILM badge + Ishanya (no subtitle) */}
      <div className="absolute top-0 left-0 z-10 p-5 sm:p-8 pointer-events-none">
        <span className="ep-glass-pill">
          <span className="ep-live-dot" aria-hidden="true" />
          <span>{event.status}</span>
        </span>
        <h2 className="font-sans font-extrabold text-[clamp(1.85rem,4.4vw,3.4rem)] leading-[1.02] tracking-[-0.035em] text-white mt-2.5 drop-shadow-sm">
          {event.title}
        </h2>
      </div>

      {/* CENTER PLAY BUTTON: Shown strictly ONLY when paused; fades out completely while playing */}
      <div
        className={`absolute inset-0 z-10 flex items-center justify-center pointer-events-none transition-all duration-300 ${
          isPlaying ? 'opacity-0 scale-95' : 'opacity-100 scale-100'
        }`}
        aria-hidden={isPlaying}
      >
        <button
          type="button"
          tabIndex={isPlaying ? -1 : 0}
          aria-label="Play Ishanya glimpse film"
          onClick={(e) => {
            e.stopPropagation();
            if (!isPlaying) togglePlay();
          }}
          className={`ep-glass-btn w-18 h-18 sm:w-20 sm:h-20 shadow-2xl ${
            isPlaying ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <svg className="w-7 h-7 sm:w-8 sm:h-8 ml-1" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 4.2l14 7.8-14 7.8z" />
          </svg>
        </button>
      </div>

      {/* MINIMALIST BOTTOM CONTROL BAR (no timestamp clutter) */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="absolute bottom-0 left-0 right-0 z-20 p-4 sm:p-7 cursor-default"
      >
        <div className="flex items-center gap-3 px-3.5 py-2.5 rounded-full bg-[#0e0e12]/58 border border-white/18 backdrop-blur-md">
          {/* Synced Play / Pause Button */}
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause Ishanya glimpse film' : 'Play Ishanya glimpse film'}
            className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-white hover:bg-white/18 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <rect x="3" y="2.5" width="3.5" height="11" rx="1" />
                <rect x="9.5" y="2.5" width="3.5" height="11" rx="1" />
              </svg>
            ) : (
              <svg className="w-4 h-4 ml-0.5" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                <path d="M4 2.5l9.5 5.5L4 13.5z" />
              </svg>
            )}
          </button>

          {/* Interactive Horizontal Progress Scrubber Bar */}
          <div className="relative flex-1 flex items-center h-6">
            <div className="absolute left-0 right-0 h-[3.5px] rounded-full bg-white/28 overflow-hidden pointer-events-none">
              <div
                className="h-full bg-white rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
            <input
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={progress}
              onChange={handleScrub}
              aria-label="Seek Ishanya glimpse film"
              className="ep-scrubber relative z-10"
            />
          </div>

          {/* Mute / Unmute Speaker Toggle */}
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
            aria-pressed={isMuted}
            className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-white hover:bg-white/18 transition-colors cursor-pointer"
          >
            {isMuted ? (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>

          {/* Fullscreen Toggle */}
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
            aria-pressed={isFullscreen}
            className="w-8 h-8 shrink-0 rounded-full flex items-center justify-center text-white hover:bg-white/18 transition-colors cursor-pointer"
          >
            {isFullscreen ? (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 3v3a2 2 0 0 1-2 2H3" />
                <path d="M21 8h-3a2 2 0 0 1-2-2V3" />
                <path d="M3 16h3a2 2 0 0 1 2 2v3" />
                <path d="M16 21v-3a2 2 0 0 1 2-2h3" />
              </svg>
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
                <path d="M3 16v3a2 2 0 0 0 2 2h3" />
                <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
