import { Testimonial } from '../types/testimonial';

export const NOVACLOUD_TESTIMONIALS: Testimonial[] = [
  {
    id: 'nc-1',
    quote:
      'Switching our distributed design reviews to NovaCloud cut weekly status meetings in half while keeping every handoff traceable.',
    author: 'Ananya Deshmukh',
    role: 'VP of Product Design',
    company: 'Kestrel Systems',
    rating: 5,
    date: 'Nov 2026',
    avatarInitials: 'AD',
  },
  {
    id: 'nc-2',
    quote:
      'The keyboard-first workspace and predictable layout made onboarding 40 new engineers smooth from day one.',
    author: 'Marcus Lindholm',
    role: 'Engineering Manager',
    company: 'Northbridge FinTech',
    rating: 5,
    date: 'Oct 2026',
    avatarInitials: 'ML',
  },
  {
    id: 'nc-3',
    quote:
      'We replaced three disconnected trackers with a single NovaCloud board. Release readiness is finally visible at a glance.',
    author: 'Priya Nair',
    role: 'Director of Operations',
    company: 'Solstice Logistics',
    rating: 5,
    date: 'Sep 2026',
    avatarInitials: 'PN',
  },
  {
    id: 'nc-4',
    quote:
      'Reliable offline sync and clear role permissions gave our field analysts confidence during quarterly audits.',
    author: 'David Okafor',
    role: 'Lead Data Analyst',
    company: 'Meridian HealthTech',
    rating: 4,
    date: 'Aug 2026',
    avatarInitials: 'DO',
  },
  {
    id: 'nc-5',
    quote:
      'Customer support responded with a working migration script in under two hours. Easily our smoothest SaaS rollout this year.',
    author: 'Elena Rostova',
    role: 'Head of Platform IT',
    company: 'Vanguard Retail Group',
    rating: 5,
    date: 'Jul 2026',
    avatarInitials: 'ER',
  },
];

export const VERDANT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'vr-1',
    quote:
      'Every single-origin roast arrives within three days of roasting. The tasting notes card turned our morning brew into a ritual.',
    author: 'Rohan Kulkarni',
    role: 'Home Barista',
    company: 'Monthly Explorer Plan',
    rating: 5,
    date: 'Dec 2026',
    avatarInitials: 'RK',
  },
  {
    id: 'vr-2',
    quote:
      'Pausing or swapping grind size takes two clicks. Zero surprise renewals and consistently bright espresso pulls.',
    author: 'Claire Beaumont',
    role: 'Studio Founder',
    company: 'Office Pantry Subscription',
    rating: 5,
    date: 'Nov 2026',
    avatarInitials: 'CB',
  },
  {
    id: 'vr-3',
    quote:
      'The compostable bags actually keep the beans fresh through week three. Our whole team looks forward to the seasonal microlots.',
    author: 'Kenji Takahashi',
    role: 'Creative Director',
    company: 'Bi-Weekly Whole Bean',
    rating: 4,
    date: 'Oct 2026',
    avatarInitials: 'KT',
  },
  {
    id: 'vr-4',
    quote:
      'Their decaf Swiss Water roast tastes indistinguishable from a regular medium roast—rare to find that level of care.',
    author: 'Sofia Alvarez',
    role: 'Verified Subscriber',
    company: 'Decaf Discovery Box',
    rating: 5,
    date: 'Sep 2026',
    avatarInitials: 'SA',
  },
];

export const MIXED_INVALID_TESTIMONIALS: unknown[] = [
  null,
  undefined,
  { id: 'bad-1', quote: '   ', author: 'Missing Quote' },
  { id: 'bad-2', quote: 'Missing author field', author: '' },
  {
    id: 'sanitized-1',
    quote:
      'Even when upstream API payloads contain malformed records, the carousel filters invalid entries and renders cleanly without console errors.',
    author: 'Meera Krishnan',
    role: 'QA Automation Lead',
    company: 'Aegis Cloud',
    rating: 99,
    date: 'Dec 2026',
  },
  {
    id: 'sanitized-2',
    quote:
      'Defensive prop validation ensures out-of-range ratings, missing initials, and null records never crash the user interface.',
    author: 'Liam Gallagher',
    role: 'Frontend Architect',
    company: 'Harbor Digital',
    rating: -2,
    date: 'Nov 2026',
  },
];
