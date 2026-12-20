// Single source of truth for the AARNA Events page.
// ONLY the 4 confirmed events are configured here — do not invent fake dates,
// venues, times, attendee counts, speakers, or extra events.

// Drop real Skill Quest photo URLs (or /assets/... paths) into `src` below.
// Empty `src` renders stylish dark-toned placeholder frames automatically.
export const skillQuestImages = [
  { src: '', alt: 'Skill Quest moment 1' },
  { src: '', alt: 'Skill Quest moment 2' },
  { src: '', alt: 'Skill Quest moment 3' },
  { src: '', alt: 'Skill Quest moment 4' },
];

export const conductedEventsData = [
  {
    id: 'skill-quest',
    num: '01',
    type: 'carousel',
    status: 'CONDUCTED',
    title: 'Skill Quest',
    subtitle: '', // Leave empty by default so no placeholder tagline renders
    images: skillQuestImages,
  },
  {
    id: 'ishanya',
    num: '02',
    type: 'video',
    status: 'GLIMPSE FILM',
    title: 'Ishanya',
    videoSrc: '', // Drop in real MP4/WebM path here
    posterSrc: '', // Drop in optional poster image path here
  },
];

export const upcomingEventsConfig = [
  {
    id: 'anvaya-2k27',
    datePrimary: 'FEB',
    dateSecondary: '2027',
    accent: 'terracotta',
    title: 'ANVAYA 2K27',
    subtitle: 'To be held in February',
    note: 'Venue, schedule, and registration links will be announced soon.',
  },
  {
    id: 'e-summit',
    datePrimary: 'TBD',
    dateSecondary: '',
    accent: 'blue-muted',
    title: 'E-SUMMIT',
    subtitle: 'To be decided',
    note: 'Venue, schedule, and registration links will be announced soon.',
  },
];

export const totalConfirmedEvents =
  conductedEventsData.length + upcomingEventsConfig.length;

export const eventsFilterOptions = [
  { id: 'all', label: `All · ${String(totalConfirmedEvents).padStart(2, '0')}` },
  { id: 'conducted', label: `Conducted · ${String(conductedEventsData.length).padStart(2, '0')}` },
  { id: 'upcoming', label: `Upcoming · ${String(upcomingEventsConfig.length).padStart(2, '0')}` },
];
