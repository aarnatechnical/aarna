import { useState } from 'react';

const BARCODE_PATTERNS = [
  [3, 1.5, 4, 2, 3.5, 2, 4.5, 1.5, 3, 4, 2, 3, 4, 2, 3.5, 2, 4, 2, 3, 4],
  [2, 3, 1.5, 4, 2, 3, 4, 2, 2.5, 1.5, 4, 3, 2, 4.5, 2, 3, 1.5, 4, 2, 3],
  [4, 2, 2.5, 3, 1.5, 4, 2, 3.5, 2, 4, 1.5, 3, 3.5, 2, 4, 1.5, 2.5, 3, 2, 4],
  [3, 2, 3.5, 1.5, 4, 2, 3, 4, 1.5, 2.5, 3, 2, 4, 2, 1.5, 3.5, 4, 2, 3, 2],
].map((widths) => {
  const bars = [];
  let cursor = 0;
  for (let i = 0; i < widths.length; i += 1) {
    const w = widths[i];
    bars.push({ x: cursor, w });
    cursor += w + (i < widths.length - 1 ? (i % 3 === 0 ? 2.4 : 2.1) : 0);
  }
  return { bars, totalWidth: cursor };
});

function BarcodeGraphic({ seed }) {
  const { bars, totalWidth } = BARCODE_PATTERNS[seed % BARCODE_PATTERNS.length];

  return (
    <svg
      className="w-full h-[18px] mt-2.5"
      viewBox={`0 0 ${totalWidth} 20`}
      fill="#0e0e10"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {bars.map((bar, i) => (
        <rect key={i} x={bar.x} y="0" width={bar.w} height="20" />
      ))}
    </svg>
  );
}

function PortraitPlaceholder() {
  return (
    <div
      className="w-full h-full flex items-center justify-center bg-[#f1f5f9] text-[#94a3b8]"
      aria-hidden="true"
    >
      <svg className="w-[62%] h-[62%]" viewBox="0 0 64 64" fill="currentColor">
        <circle cx="32" cy="24" r="12" />
        <path d="M12 56c0-11 9-18 20-18s20 7 20 18v2H12v-2z" />
      </svg>
    </div>
  );
}

export default function LanyardBadge({
  member,
  index,
  photoSrc,
  photoId,
  onSelect,
  onUploadRequest,
}) {
  const [failedSrc, setFailedSrc] = useState(null);

  const isRed = index % 2 === 0;
  const tiltDeg = isRed ? -1.5 : 1.5;
  const strapClass = isRed ? 'tp-strap tp-strap-red' : 'tp-strap tp-strap-blue';
  const showImage = Boolean(photoSrc) && failedSrc !== photoSrc;
  const displayName = member.name || 'Name TBA';

  return (
    <div
      className="tp-lanyard-wrap"
      style={{ transform: `rotate(${tiltDeg}deg)` }}
    >
      {/* Woven fabric lanyard strap anchored flush from top edge of viewport */}
      <div className={strapClass} aria-hidden="true" />

      {/* Realistic metallic silver clasp / swivel clip */}
      <svg
        className="w-8 h-7 -mt-1 -mb-2 relative z-10 pointer-events-none"
        viewBox="0 0 32 28"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`tpMetal-${member.id.replace(/\W+/g, '')}`} x1="0" y1="0" x2="32" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f3f4f6" />
            <stop offset="45%" stopColor="#b8bec7" />
            <stop offset="100%" stopColor="#6b7280" />
          </linearGradient>
        </defs>
        <rect
          x="7"
          y="1"
          width="18"
          height="8"
          rx="2"
          fill={`url(#tpMetal-${member.id.replace(/\W+/g, '')})`}
          stroke="#6b7280"
          strokeWidth="1.1"
        />
        <circle
          cx="16"
          cy="14"
          r="4.4"
          fill="none"
          stroke="#9ca3af"
          strokeWidth="2.2"
        />
        <path
          d="M13 18 C 11 26, 21 26, 19 18"
          fill="none"
          stroke="#6b7280"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      {/* White rounded plastic badge holder (relative shell keeps upload button as sibling) */}
      <div className="tp-badge-shell relative w-full">
        <button
          type="button"
          onClick={() => onSelect(member, photoSrc)}
          className="tp-badge-holder"
          aria-label={`View ${displayName}, ${member.role}, ${member.id}`}
        >
          {/* Punch holes & horizontal slot */}
          <div className="tp-punch-row" aria-hidden="true">
            <span className="tp-punch-dot" />
            <span className="tp-punch-slot" />
            <span className="tp-punch-dot" />
          </div>

          {/* Exact Inner Badge Stack */}
          <div className="tp-badge-inner">
            {/* 1. Small bold AARNA wordmark */}
            <p className="font-sans font-extrabold text-[15px] tracking-[-0.045em] text-[#0e0e10] leading-none">
              AARNA
            </p>

            {/* 2. Tiny uppercase label MEMBER #001 – #046 */}
            <p className="text-[8px] font-bold uppercase tracking-[0.14em] text-[#6b7280] mt-1 mb-2.5 tabular-nums">
              {member.id}
            </p>

            {/* 3. Square portrait photo (or clean silhouette placeholder) */}
            <div className="tp-portrait-box">
              {showImage ? (
                <img
                  id={photoId}
                  src={photoSrc}
                  alt={displayName}
                  loading="lazy"
                  className="w-full h-full object-cover object-top"
                  onError={() => setFailedSrc(photoSrc)}
                />
              ) : (
                <PortraitPlaceholder />
              )}
            </div>

            {/* 4. Bold member name */}
            <h3
              className={`font-sans font-bold text-[13px] leading-tight truncate ${
                member.name ? 'text-[#0e0e10]' : 'text-[#6b7280]'
              }`}
            >
              {displayName}
            </h3>

            {/* 5. Crisp role subtitle */}
            <p className="text-[10.5px] font-semibold text-[#4b5563] mt-0.5 leading-snug truncate">
              {member.role}
            </p>

            {/* 6. Crisp horizontal black barcode graphic */}
            <BarcodeGraphic seed={index} />
          </div>
        </button>

        {/* Optional in-browser photo preview uploader (sibling button at top corner, valid HTML5) */}
        {onUploadRequest && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onUploadRequest(photoId);
            }}
            title={`Upload preview photo for ${displayName}`}
            aria-label={`Upload preview photo for ${displayName}`}
            className="tp-upload-trigger"
          >
            <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
