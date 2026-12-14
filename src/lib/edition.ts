import { getCollection } from 'astro:content';

/** Returns the most recent edition of the race. */
export async function getCurrentEdition() {
  const editions = await getCollection('editions');
  const sorted = editions.sort((a, b) => b.data.year - a.data.year);
  const current = sorted[0];
  if (!current) throw new Error('No race edition found in src/content/editions');
  return current;
}

export const formatDate = (date: Date) =>
  new Intl.DateTimeFormat('fr-FR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Paris',
  }).format(date);
