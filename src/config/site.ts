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
    email: 'contact@herosinvisibles.fr',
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
      href: 'https://www.monetico-online-asso.com/soutenir-lassociation-heros-invisibles/page-de-don',
      comingSoon: 'Le don en ligne arrive bientôt : c’est ici que vous pourrez soutenir l’association.',
    },
  } satisfies Record<string, { href: string | null; comingSoon: string }>,

  /**
   * Race page: set to true once the details are known, to show the courses and
   * practical info (including the regulation button) again.
   * While false, the distances only list the details already known, followed by
   * "Plus d’informations à venir".
   */
  showRaceDetails: false as boolean,

  links: {
    // TODO: replace with the Perf Event results page URL after the race
    results: '/resultats',
    // Not published while the regulation is a draft (null hides the button).
    // To publish: copy regulation/reglement-course-2027.pdf to public/documents/
    // and set this to '/documents/reglement-course-2027.pdf'.
    regulation: null as string | null,
  },

  legal: {
    publisher: 'Julie Moreau, présidente de l’association',
    rna: 'W732012470',
    address: '166 allée des Treilles, 73490 La Ravoire',
    host: 'Netlify, Inc., 101 2nd Street, Suite 575, San Francisco, CA 94105, États-Unis — netlify.com',
  },
} as const;

export const nav = [
  { href: '/', label: 'Accueil' },
  { href: '/course', label: 'La course' },
  { href: '/association', label: 'L’association' },
  { href: '/comprendre-la-bipolarite', label: 'Comprendre la bipolarité' },
  { href: '/comment-aider', label: 'Comment aider ?' },
  { href: '/contact', label: 'Contact' },
] as const;
