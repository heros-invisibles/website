# Décisions et points ouverts

Dernière mise à jour : 14 décembre 2026.

## L'association

- **Nom** : Héros Invisibles.
- **Nom de la course** : la Course des Héros.
- **Mission** : briser le silence autour de la bipolarité et de la santé mentale, en organisant des courses à pied en Savoie.
- **Origine** : en mémoire d'Hugo, frère de Julie, atteint d'un trouble bipolaire.
- **Présidente et fondatrice** : Julie, sœur d'Hugo. Elle est directrice de la publication du site et signe le texte sur Hugo.
- **Instagram** : [@heros.invisibles](https://www.instagram.com/heros.invisibles/).
- **E-mail** : contact@herosinvisibles.fr.
- **Numéro RNA** : W732012470.
- **Siège social** : 166 allée des Treilles, 73490 La Ravoire.
- **Slogan** : « Courir pour une belle cause ».

## La course

- **Date** : dimanche 16 mai 2027.
- **Lieu** : La Ravoire (73).
- **Distances** : 5 km et 10 km.
- **Après la course** : bibliothèque vivante sur la santé mentale (témoignages de personnes vivant avec un trouble psychique), à la Halle Henri Salvador, ouverte à tout le monde.
- **Fréquence** : une seule course par an. Chaque année est modélisée comme une « édition ».

## Stack technique

| Sujet | Décision | Raison |
|---|---|---|
| Type de site | Site statique | Pas de serveur : gratuit, sans maintenance, peu de surface d'attaque, rapide |
| Framework | Astro | Proche du HTML, pas de JS envoyé par défaut, *content collections* typées |
| Contenu | Markdown dans Git | Versionné avec le code |
| Administration | Decap CMS, avec workflow de relecture (*editorial workflow*) | Gratuit, basé sur Git ; brouillon → relecture → publication |
| Hébergement | Netlify | OAuth GitHub natif pour Decap, aperçus des PR, formulaires |
| Photos | Stockées dans le dépôt, optimisées au build | Volume raisonnable |
| Vidéos | YouTube ou Vimeo, lecteur chargé au clic | Pas d'hébergement vidéo ; pas de cookies avant le clic |
| Statistiques (plus tard) | Plausible ou Umami | Sans cookies |
| Langue | Français uniquement | — |

**Alternatives écartées** : WordPress (maintenance, sécurité, coût), ASP.NET ou Blazor (serveur inutile pour un site de contenu), Statiq (écosystème trop petit), CMS headless hébergé comme Sanity (pas nécessaire pour 3 éditeurs).

## Organisation

- **GitHub** : organisation `heros-invisibles` (conditions d'entreprise acceptées au nom de l'association).
- **Dépôt** : `heros-invisibles/site`, **privé**, pour que les brouillons d'articles ne soient pas publics.
- **Éditeurs** : 3 personnes, avec un compte GitHub personnel et l'authentification à deux facteurs, membres d'une équipe « Rédaction » avec le droit Write.
- **Relecture** : par convention, on ne publie pas son propre article.
- **Nom de domaine** : chez OVHcloud, séparé de l'hébergeur. Suggestion : `herosinvisibles.fr`.

## Prestataires

| Besoin | Prestataire | Intégration au site |
|---|---|---|
| Inscriptions et chronométrage | Perf Event | Lien vers leur formulaire (intégration à confirmer) |
| Dons | Monetico Online Asso (conseillé par la banque) | Lien vers leur page de don (actif) |

En attendant la réponse de Perf Event, le bouton « S’inscrire » est affiché en mode « Bientôt » (badge et bulle d’explication). Il suffira de renseigner l'URL dans `src/config/site.ts` (`actions`) pour l'activer. Questions en cours : [questions-prestataires.md](questions-prestataires.md).

## Page « Comment aider ? »

- Trois façons d'aider : faire un don, devenir bénévole, devenir partenaire. Pas d'adhésion en ligne (décision du 29 décembre 2026).
- **Bénévoles** : uniquement pour la Course des Héros, personnes majeures avec le permis de conduire.
- Deux formulaires Netlify distincts : `benevole` et `partenaire`.

## Identité visuelle

| Rôle | Couleur | Origine |
|---|---|---|
| Vert sapin | `#3F5E4A` | Annonce Instagram de la course |
| Vert maillot | `#1F9A5C` | Maillot |
| Vert foncé (texte) | `#12673F` | Dérivé du maillot, pour le contraste |
| Jaune maillot | `#F1F0BE` | Maillot |
| Crème | `#FCFBF2` | Fond |
| Encre | `#1A1A1A` | Texte |
| Rose logo | `#F7D3DB` | Logo |
| Rouge cœur | `#D21F30` | Logo |

Les couleurs du maillot sont des approximations relevées sur photo : à remplacer par les codes exacts du fournisseur si possible.

- **Polices** : Fraunces pour les titres, Inter pour le texte, Caveat pour les touches manuscrites. Toutes sont auto-hébergées, sans appel à Google Fonts.
- **Carrousel Instagram sur la bipolarité** : on reprend **uniquement le texte**, reformulé et corrigé, sans le visuel.

## Contenu sensible

- Approche « Papageno » : ne jamais détailler les circonstances du décès d'Hugo, mettre en avant l'aide et l'espoir, afficher le **3114**.
- Page « Comprendre la bipolarité » : citer la source (Santé Psy Jeunes, 2024) et préciser que les informations ne remplacent pas un avis médical.
- Droit à l'image : voir [droit-a-l-image.md](droit-a-l-image.md).

## Points ouverts

- [ ] Informations pratiques de la course : horaires, lieu exact de départ et d'arrivée, tarifs, âge minimum, retrait des dossards, parking, ravitaillements.
- [ ] Tracés GPX du 5 km et du 10 km.
- [ ] Textes : présentation de l'association, reformulation de la page « Comprendre la bipolarité » à faire valider.
- [ ] Calendrier : date de mise en ligne, date d'ouverture des inscriptions.
- [ ] Deuxième owner de l'organisation GitHub.
- [ ] Logo avec fond (seule la version transparente a été fournie).
- [ ] Galerie photo, newsletter : à décider.
- [ ] Réponses de Perf Event.
