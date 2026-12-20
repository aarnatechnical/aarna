// Central Nano Banana 3 Art Slot Manifest
// Drop transparent PNG/WebP cutouts into /public/assets/ matching each `src` path.
// Until real files exist, <FloatingArtStage /> automatically renders clean painterly SVG fallbacks.

export const artAssetSlots = {
  heroMain: {
    id: 'SLOT_HERO_MAIN_01',
    label: 'Hero Sculpture',
    layerDepth: 2,
    aspectRatio: '4 / 5',
    floatDuration: 7.4,
    floatAmp: 12,
    tiltIntensity: 14,
    fallbackKind: 'heroSculpture',
    swapFrames: [
      {
        src: '/assets/hero-main-a.webp',
        alt: 'AARNA sculptural studio object — state A',
        note: 'sketch -> sculpture',
      },
      {
        src: '/assets/hero-main-b.webp',
        alt: 'AARNA sculptural studio object — state B',
        note: 'idea -> live build',
      },
    ],
  },
  heroWash: {
    id: 'SLOT_HERO_WASH_BG',
    label: 'Atmospheric Wash',
    layerDepth: 0,
    aspectRatio: '16 / 9',
    floatDuration: 12,
    floatAmp: 8,
    tiltIntensity: 4,
    fallbackKind: 'heroWash',
    swapFrames: [
      {
        src: '/assets/hero-wash.webp',
        alt: 'Soft cobalt and ochre watercolor wash',
        note: 'cotton paper wash',
      },
    ],
  },
  floatSwap: {
    id: 'SLOT_FLOAT_SWAP_A/B',
    label: 'Morphing Tool',
    layerDepth: 3,
    aspectRatio: '1 / 1',
    floatDuration: 6.2,
    floatAmp: 10,
    tiltIntensity: 18,
    fallbackKind: 'morphTool',
    swapFrames: [
      {
        src: '/assets/float-swap-a.webp',
        alt: 'Expressive painted studio brush & nib',
        note: 'craft with ink',
      },
      {
        src: '/assets/float-swap-b.webp',
        alt: 'Painterly film viewfinder & reel',
        note: 'frame every story',
      },
    ],
  },
  eventsStamp: {
    id: 'SLOT_EVENTS_STAMP_01',
    label: 'Exhibition Stamp',
    layerDepth: 1,
    aspectRatio: '3 / 2',
    floatDuration: 8.2,
    floatAmp: 7,
    tiltIntensity: 10,
    fallbackKind: 'eventsStamp',
    swapFrames: [
      {
        src: '/assets/events-stamp.webp',
        alt: 'Painted exhibition stamp emblem',
        note: 'open studio season',
      },
      {
        src: '/assets/events-stamp-b.webp',
        alt: 'Painted spark emblem',
        note: 'see you on campus',
      },
    ],
  },
};
