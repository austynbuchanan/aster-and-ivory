/**
 * Central site config for Aster & Ivory Travel Company.
 *
 * Swap upcoming links here — each one is a 1-line edit.
 * Brand colors below are the same hex values used in CSS, itineraries,
 * business cards, and Canva / Tern templates.
 */

export const siteName = 'Aster & Ivory Travel Company';
export const siteShortName = 'Aster & Ivory';
export const siteTagline = 'Travel Company';
export const siteUrl = 'https://asterandivorytravel.com';
export const advisorName = 'Jessica';
export const advisorShortName = 'Jess';

export const email = 'jess@asterandivorytravel.com';
export const phoneDisplay = '(937) 272-5173';
export const phoneHref = 'tel:+19372725173';

/**
 * Upcoming external links.
 * Leave a value empty to keep the graceful on-site fallback.
 */
export const links = {
  /**
   * Replace with Jessica's Google Calendar / Google Meet booking link once ready.
   * Until then, "Book a Discovery Call" opens the on-site discovery section.
   */
  discoveryCallUrl: '/inquire/#discovery-call',

  /**
   * Tern CRM trip-inquiry form link.
   * Leave empty until Jessica sends it. When empty, /inquire/ shows the
   * built-in inquiry and contact option.
   */
  ternInquiryUrl: '',

  /**
   * Email newsletter / lead-magnet form action URL.
   * Leave empty until Jessica chooses an email tool. When empty, the signup
   * band invites visitors to email instead of posting a broken form.
   */
  newsletterActionUrl: '',

  /**
   * Facebook page URL. Leave empty until the page is live.
   * The Facebook link is omitted from the site while this is empty.
   */
  facebookUrl: '',
} as const;

export const discoveryCallIsExternal = /^https?:\/\//i.test(links.discoveryCallUrl);
export const hasTernInquiry = links.ternInquiryUrl.trim().length > 0;
export const hasNewsletterAction = links.newsletterActionUrl.trim().length > 0;
export const hasFacebook = links.facebookUrl.trim().length > 0;

/**
 * Seller of Travel registrations. These four numbers must appear in the footer.
 */
export const sellerOfTravel = [
  { region: 'CA', number: '2130335-70' },
  { region: 'WA', number: '604118560' },
  { region: 'FL', number: 'ST41147' },
  { region: 'HI', number: 'TAR-7575-0' },
] as const;

export const sellerOfTravelLine = sellerOfTravel
  .map((item) => `${item.region}: ${item.number}`)
  .join(' | ');

/**
 * Exact brand palette. Reuse these values for itineraries, cards, and templates.
 * This test branch uses the Light Blue Caribbean surfaces below for the live site.
 * Small gold-toned text uses burnishedGoldDeep (#73592E) or slateOcean for WCAG AA.
 * Burnished gold stays on rules, borders, icons, and decorative accents.
 */
export const brandColors = {
  slateOcean: { name: 'Slate Ocean', hex: '#2C4251', rgb: '44, 66, 81', cmyk: '46, 19, 0, 68' },
  slateNavy: { name: 'Slate Navy', hex: '#3A506B', rgb: '58, 80, 107', cmyk: '46, 25, 0, 58' },
  harborSlate: { name: 'Harbor Slate', hex: '#566B82', rgb: '86, 107, 130', cmyk: '34, 18, 0, 49' },
  deepSlate: { name: 'Deep Slate', hex: '#2C3D54', rgb: '44, 61, 84', cmyk: '48, 27, 0, 67' },
  burnishedGold: { name: 'Burnished Gold', hex: '#9A7B48', rgb: '154, 123, 72', cmyk: '0, 20, 53, 40' },
  burnishedGoldDeep: { name: 'Burnished Gold, deep', hex: '#73592E', rgb: '115, 89, 46' },
  logoIvory: { name: 'Logo Ivory', hex: '#F7F2EA', rgb: '247, 242, 234', cmyk: '0, 2, 5, 3' },
  logoGold: { name: 'Logo Gold', hex: '#B3892B', rgb: '179, 137, 43', cmyk: '0, 23, 76, 30' },
  logoInkSlate: { name: 'Logo Ink Slate', hex: '#1E2B34', rgb: '30, 43, 52', cmyk: '42, 17, 0, 80' },
  paleLimestone: { name: 'Pale Limestone', hex: '#E7E1DB', rgb: '231, 225, 219', cmyk: '0, 3, 5, 9' },
  warmDriftwood: { name: 'Warm Driftwood', hex: '#DFD8D1', rgb: '223, 216, 209', cmyk: '0, 3, 6, 13' },
  softTaupeStone: { name: 'Soft Taupe Stone', hex: '#D9D1C9', rgb: '217, 209, 201', cmyk: '0, 4, 7, 15' },
  oatmealStone: { name: 'Oatmeal Stone', hex: '#EAE4DE', rgb: '234, 228, 222', cmyk: '0, 3, 5, 8' },
  ivoryLinen: { name: 'Ivory Linen', hex: '#F0E8DC', rgb: '240, 232, 220', cmyk: '0, 3, 8, 6' },
  cardCream: { name: 'Card Cream', hex: '#FCF9F4', rgb: '252, 249, 244', cmyk: '0, 1, 3, 1' },
  ivorySand: { name: 'Ivory Sand', hex: '#E5DCCE', rgb: '229, 220, 206', cmyk: '0, 4, 10, 10' },
  seaMist: { name: 'Caribbean Sea Mist', hex: '#EAF3F7', rgb: '234, 243, 247', cmyk: '5, 2, 0, 3' },
  lagoonMist: { name: 'Lagoon Mist', hex: '#DCEBF2', rgb: '220, 235, 242', cmyk: '9, 3, 0, 5' },
  coastalSky: { name: 'Coastal Sky White', hex: '#F4F9FC', rgb: '244, 249, 252', cmyk: '3, 1, 0, 1' },
  coastalCream: { name: 'Coastal Cream', hex: '#F9FCFD', rgb: '249, 252, 253', cmyk: '2, 0, 0, 1' },
  seaGlassHeader: { name: 'Sea Glass Header', hex: '#C8DDE7', rgb: '200, 221, 231', cmyk: '13, 4, 0, 9' },
  seaGlass: { name: 'Sea Glass', hex: '#C9DEE8', rgb: '201, 222, 232', cmyk: '13, 4, 0, 9' },
} as const;

export const stonePairings = [
  {
    id: 'caribbean-sea-mist',
    label: 'Light Blue Caribbean',
    note: 'Current site default on this test branch',
    background: brandColors.seaMist.hex,
    band: brandColors.lagoonMist.hex,
    card: brandColors.coastalCream.hex,
    border: brandColors.seaGlass.hex,
  },
  {
    id: 'ivory-linen',
    label: 'Logo Ivory + Ivory Linen',
    note: 'Ivory comparison',
    background: brandColors.logoIvory.hex,
    band: brandColors.ivoryLinen.hex,
    card: brandColors.cardCream.hex,
    border: brandColors.ivorySand.hex,
  },
  {
    id: 'limestone-driftwood',
    label: 'Pale Limestone + Warm Driftwood',
    note: 'Stone comparison',
    background: brandColors.paleLimestone.hex,
    band: brandColors.warmDriftwood.hex,
    card: brandColors.cardCream.hex,
    border: brandColors.ivorySand.hex,
  },
  {
    id: 'limestone-taupe',
    label: 'Pale Limestone + Soft Taupe Stone',
    note: 'Deeper alternating band',
    background: brandColors.paleLimestone.hex,
    band: brandColors.softTaupeStone.hex,
    card: brandColors.cardCream.hex,
    border: brandColors.ivorySand.hex,
  },
  {
    id: 'oatmeal-limestone',
    label: 'Oatmeal Stone + Pale Limestone',
    note: 'Lighter stone pairing',
    background: brandColors.oatmealStone.hex,
    band: brandColors.paleLimestone.hex,
    card: brandColors.cardCream.hex,
    border: brandColors.ivorySand.hex,
  },
  {
    id: 'oatmeal-driftwood',
    label: 'Oatmeal Stone + Warm Driftwood',
    note: 'Soft oatmeal pairing',
    background: brandColors.oatmealStone.hex,
    band: brandColors.warmDriftwood.hex,
    card: brandColors.cardCream.hex,
    border: brandColors.ivorySand.hex,
  },
] as const;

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

/**
 * Photo slots. Drop Jessica's Tern resort photos and portrait into /public/images/
 * and set `src` here. Empty `src` keeps the architectural frame instead of a broken image.
 */
export const photos = {
  jessica: {
    src: '',
    alt: 'Jessica, owner of Aster & Ivory Travel Company',
  },
  honeymoons: {
    src: '',
    alt: 'A quiet Caribbean resort setting for a honeymoon',
  },
  milestones: {
    src: '',
    alt: 'A calm Caribbean terrace for a milestone trip',
  },
  reconnect: {
    src: '',
    alt: 'An all-inclusive Caribbean stay for rest and time together',
  },
  smallGroups: {
    src: '',
    alt: 'A Caribbean resort gathering place for a small group trip',
  },
  sandals: {
    src: '',
    alt: 'A Sandals resort setting in the Caribbean',
  },
} as const;

export const navItems = [
  { href: '/', label: 'Home' },
  { href: '/specialties/', label: 'Specialties' },
  { href: '/about/', label: 'About' },
  { href: '/inquire/', label: 'Inquire' },
] as const;

export const specialties = [
  {
    id: 'honeymoons',
    title: 'Honeymoons',
    href: '/specialties/#honeymoons',
    photo: photos.honeymoons,
    summary:
      'The first trip as a married couple, planned so you can rest after the wedding instead of managing another calendar.',
    detail:
      'A honeymoon should feel like a real pause. I match you with an all-inclusive Caribbean resort based on the pace, privacy, and setting you actually want, then handle the booking so the week can stay about the two of you.',
  },
  {
    id: 'milestones',
    title: 'Milestones',
    href: '/specialties/#milestones',
    photo: photos.milestones,
    summary:
      'Anniversaries, personal wins, and other reasons to mark the moment with a trip that is already taken care of.',
    detail:
      'Some trips are for a date on the calendar. Others are for a promotion, a birthday that matters, or a win you have been waiting to celebrate. I plan the stay around the occasion and keep the logistics quiet.',
  },
  {
    id: 'reconnect',
    title: 'Relax & Reconnect',
    href: '/specialties/#reconnect',
    photo: photos.reconnect,
    summary:
      'Time away for two, without a packed itinerary — a well-earned break from everyday life.',
    detail:
      'For couples who rarely get the chance to slow down. These trips are for rest, conversation, and being somewhere warm, with the details handled before you leave home.',
  },
  {
    id: 'small-groups',
    title: 'Small Groups',
    href: '/specialties/#small-groups',
    photo: photos.smallGroups,
    summary:
      'Travel with friends, with room for time together and a clear plan for the group.',
    detail:
      'For those who love vacationing with friends, I plan small group travel with a focus on meaningful experiences together. That includes couples traveling as a group and solo travelers joining friends.',
  },
] as const;

export const sandalsSpecialty = {
  id: 'sandals',
  title: 'Sandals Resorts',
  photo: photos.sandals,
  summary:
    'My current resort specialty is Sandals Resorts, with destinations throughout the Caribbean.',
  detail:
    'Sandals properties are not interchangeable. I help you compare the islands, room categories, and atmosphere so you land at the resort that fits how you like to spend a week, not the one with the loudest ad.',
} as const;

export const processSteps = [
  {
    step: '01',
    title: 'Complimentary 1-Hour Discovery Call',
    summary:
      'Schedule directly online to talk through travel preferences, dates, and what you want out of the trip.',
  },
  {
    step: '02',
    title: 'Personalized Quote',
    summary:
      'Receive resort recommendations and a quote built around how you actually like to vacation.',
  },
  {
    step: '03',
    title: 'Booking & Ongoing Updates',
    summary:
      'Once approved, I handle booking and travel logistics, with clear communication and periodic updates leading up to departure.',
  },
  {
    step: '04',
    title: '24/7 Support While You Travel',
    summary:
      'I am available 24/7 for urgent travel concerns, so if anything unexpected comes up, I work to resolve it while you stay on vacation.',
  },
] as const;

export const aboutBio = [
  'Jessica here, owner of Aster & Ivory Travel Company. I plan romantic, all-inclusive getaways across the Caribbean for couples who rarely get the chance to slow down.',
  "Whether it's a honeymoon, a milestone, or a well-earned break to celebrate a win, I'll match you with the right resort and personalize your getaway. For those who love vacationing with friends, I offer small group travel with a focus on meaningful experiences together.",
  "No matter the occasion, my support extends beyond getting you there. If something unexpected comes up during your trip, I'm just a call away to help get things back on track.",
] as const;

/**
 * FAQ answers are not ready yet. Keep this list empty until Jessica writes
 * real questions and answers after a few bookings. Do not invent placeholder Q&As.
 * When ready, add items here and render <FaqSection /> on the homepage.
 */
export const faqs: { question: string; answer: string }[] = [];
