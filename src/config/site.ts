/**
 * Central site configuration.
 * Every external link (registration, donation, results) lives here, so that
 * switching from placeholder pages to the providers' URLs is a one-line change.
 */
export const site = {
  name: 'Héros Invisibles',
  tagline: 'Courir pour une belle cause',
  description:
    "Héros Invisibles est une association savoyarde qui brise le silence autour de la bipolarité et de la santé mentale, en organisant des courses à pied.",

  contact: {
    email: 'herosinvisibles@proton.me',
  },

  social: {
    instagram: 'https://www.instagram.com/heros.invisibles/',
  },

  /**
   * Call-to-action links handled by external providers.
   * While `href` is null, buttons are rendered in a "coming soon" state
   * showing the `comingSoon` message (see src/components/ActionButton.astro).
   */
  actions: {
    registration: {
      // TODO: set to the Perf Event registration URL
      href: null,
      comingSoon: 'Les inscriptions ouvriront bientôt : c’est ici que vous pourrez vous inscrire.',
    },
    donation: {
      // TODO: set to the Monetico Online Asso donation page URL
      href: null,
      comingSoon: 'Le don en ligne arrive bientôt : c’est ici que vous pourrez soutenir l’association.',
    },
  } satisfies Record<string, { href: string | null; comingSoon: string }>,

  links: {
    // TODO: replace with the Perf Event results page URL after the race
    results: '/resultats',
    // Generated from regulation/reglement-2027.html with `npm run regulation:pdf`
    regulation: '/documents/reglement-course-2027.pdf',
  },

  legal: {
    publisher: 'Julie, présidente de l’association',
    rna: '[À compléter : numéro RNA]',
    address: '166 allée des Treilles, 73490 La Ravoire',
    host: 'Netlify, Inc. — San Francisco, États-Unis — netlify.com [À vérifier : adresse postale exacte]',
  },
} as const;

export const nav = [
  { href: '/', label: 'Accueil' },
  { href: '/course', label: 'La course' },
  { href: '/association', label: 'L’association' },
  { href: '/comprendre-la-bipolarite', label: 'Comprendre la bipolarité' },
  { href: '/contact', label: 'Contact' },
] as const;
