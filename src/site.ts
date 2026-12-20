export const siteName = 'Aster & Ivory Travel Company';
export const siteShortName = 'Aster & Ivory';
export const siteTagline = 'Travel Company';
export const siteUrl = 'https://asterandivorytravel.com';
export const contactEmail = 'jess@asterandivorytravel.com';
export const advisorName = 'Jess';

export const logo = {
  alt: 'Aster & Ivory Travel Company logo',
  original: '/images/aster-and-ivory-logo.png',
  png256: '/images/aster-and-ivory-logo-256.png',
  png512: '/images/aster-and-ivory-logo-512.png',
  png1024: '/images/aster-and-ivory-logo-1024.png',
  webp256: '/images/aster-and-ivory-logo-256.webp',
  webp512: '/images/aster-and-ivory-logo-512.webp',
  webp1024: '/images/aster-and-ivory-logo-1024.webp',
  og: '/images/og-image.jpg',
} as const;

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/specialties/', label: 'Specialties' },
  { href: '/about/', label: 'About' },
  { href: '/inquire/', label: 'Inquire' },
] as const;

export const specialties = [
  {
    title: 'European escapes',
    summary:
      'Unhurried city stays, countryside inns, and rail-linked itineraries shaped around how you like to travel.',
    detail:
      'From a first visit to Italy to a slower return through France, Portugal, or the Alps, these trips balance well-chosen hotels with time to wander.',
  },
  {
    title: 'Honeymoons & milestone trips',
    summary:
      'Celebrations planned with privacy, pace, and a few unforgettable moments already held in reserve.',
    detail:
      'Anniversaries, proposals, sabbaticals, and honeymoons — designed so the logistics stay quiet and the occasion feels personal.',
  },
  {
    title: 'Luxury resorts & cruises',
    summary:
      'Carefully matched properties and sailings, with the room categories, transfers, and extras that actually matter.',
    detail:
      'Resort weeks, expedition voyages, and classic ocean itineraries, selected for service, setting, and the way you want the days to feel.',
  },
  {
    title: 'Family & group itineraries',
    summary:
      'Multi-generational trips and friend getaways with a clear plan, flexible days, and fewer moving parts to manage.',
    detail:
      'Shared villas, connecting rooms, private guides, and pacing that works for different ages — without turning the holiday into a spreadsheet.',
  },
] as const;

export const processSteps = [
  {
    step: '01',
    title: 'Discovery',
    summary:
      'A conversation about where you want to go, how you like to travel, and what this trip needs to feel like.',
  },
  {
    step: '02',
    title: 'Custom itinerary',
    summary:
      'A tailored plan with routing, stays, and experiences — refined together until it feels like yours.',
  },
  {
    step: '03',
    title: 'Booking & support',
    summary:
      'Reservations handled with care, plus a clear record of confirmations, timing, and who to contact.',
  },
  {
    step: '04',
    title: 'Travel',
    summary:
      'You go. Aster & Ivory stays available for the practical details, changes, and last-minute questions.',
  },
] as const;
