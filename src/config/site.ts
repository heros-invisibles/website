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
    // TODO: replace once the domain and mailbox exist
    email: 'contact@herosinvisibles.fr',
  },

  social: {
    instagram: 'https://www.instagram.com/heros.invisibles/',
  },

  links: {
    // TODO: replace with the Perf Event registration URL
    registration: '/inscription',
    // TODO: replace with the Monetico Online Asso donation page URL
    donation: '/dons',
    // TODO: replace with the Perf Event results page URL after the race
    results: '/resultats',
  },

  legal: {
    publisher: 'Julie, présidente de l’association',
    rna: '[À compléter : numéro RNA]',
    address: '[À compléter : adresse du siège social]',
    host: 'Netlify, Inc. — San Francisco, États-Unis — netlify.com [À vérifier : adresse postale exacte]',
  },
} as const;

export const nav = [
  { href: '/', label: 'Accueil' },
  { href: '/course', label: 'La course' },
  { href: '/association', label: 'L’association' },
  { href: '/comprendre-la-bipolarite', label: 'Comprendre la bipolarité' },
  { href: '/actualites', label: 'Actualités' },
  { href: '/contact', label: 'Contact' },
] as const;
