# Avant de partager le site

Checklist de ce qu'il reste à faire avant d'annoncer le site publiquement (Instagram, flyers, bouche-à-oreille).

Dernière mise à jour : 21 décembre 2026.

> **Règle simple** : aucun marqueur jaune **[À compléter : …]** ne doit rester visible sur le site en ligne. Pour chaque information manquante, soit on la complète, soit on masque la section concernée jusqu'à ce qu'on l'ait.

## 🔴 Bloquant : à faire avant de partager

### Mise en ligne

- [ ] Déployer le site sur Netlify (compte, import du dépôt `heros-invisibles/website`, premier déploiement).
- [x] Ajouter le fichier `netlify.toml` au dépôt (build, version de Node, en-têtes de sécurité).
- [ ] Activer la détection des formulaires dans Netlify et configurer la notification e-mail vers `contact@herosinvisibles.fr`.
- [ ] Envoyer un message de test via chaque formulaire (contact, bénévole, partenaire) et vérifier sa réception (y compris dans les spams).
- [ ] Réserver le nom de domaine chez OVHcloud, le brancher sur Netlify et vérifier que le HTTPS fonctionne.
- [ ] Mettre à jour l'URL du site dans `astro.config.mjs` avec le domaine définitif.

### Mentions légales et confidentialité

- [x] Ajouter le **numéro RNA** de l'association (`src/config/site.ts`).
- [x] Vérifier et compléter l'**adresse postale de Netlify** (hébergeur) dans les mentions légales.
- [ ] Page Confidentialité :
  - [x] indiquer que les messages du formulaire sont stockés chez Netlify (États-Unis) ;
  - [x] fixer une **durée de conservation** des messages : un an au maximum (penser à supprimer les anciens messages dans Netlify et dans la boîte mail) ;
  - [x] nommer les prestataires (Perf Event, Monetico) avec un lien vers leurs politiques de confidentialité.
- [ ] Faire relire les mentions légales et la confidentialité par une personne compétente.

### Contenu sensible

- [ ] Faire relire la page **« Comprendre la bipolarité »** (reformulation à valider, idéalement par un ou une professionnel·le de santé).
- [x] Présentation de l'association : texte « Notre histoire » en ligne sur la page **L'association** (présentation de l'équipe à ajouter plus tard, si souhaité).

### Page La course

Seules les distances (5 km et 10 km) sont affichées. « Les parcours » et « Infos pratiques » (avec le bouton du règlement) sont **masqués** et remplacés par « Plus d'informations à venir ». Une heure, un tarif, un dénivelé ou un âge ajouté dans `src/content/editions/2027.md` s'affiche tout seul. Pour les réafficher : `showRaceDetails: true` dans `src/config/site.ts`, une fois ces informations complétées :

- [ ] Heure de départ de chaque distance.
- [ ] Tarifs.
- [ ] Dénivelé.
- [ ] Âge minimum.
- [ ] Lieu exact de départ et d'arrivée à La Ravoire.
- [ ] Retrait des dossards (lieu et horaires).
- [ ] Accès et parking.
- [ ] Ravitaillements.
- [ ] Vestiaires et consignes.

### Règlement de la course

Le règlement est un PDF (`regulation/reglement-course-2027.pdf`), généré depuis `regulation/reglement-2027.html` avec `npm run regulation:pdf`. C'est une version provisoire : les passages à compléter sont surlignés en jaune. Il est **exclu du site** tant qu'il n'est pas terminé. Pour le publier : copier le PDF dans `public/documents/` et renseigner `links.regulation` dans `src/config/site.ts` (le bouton « Règlement de la course » réapparaît alors dans Infos pratiques).

- [x] Numéro RNA.
- [ ] Horaires de départ, lieu de départ et d'arrivée, routes ouvertes ou fermées, ravitaillements.
- [ ] Valider les âges minimum et les règles licence / PPS / certificat médical avec la FFA pour la saison 2027.
- [ ] Tarifs, date de clôture, nombre maximum de participants, inscription sur place ou non.
- [ ] Politique d'annulation et de remboursement (par le participant et par l'organisation).
- [ ] Retrait des dossards : lieu, jours et horaires.
- [ ] Récompenses.
- [ ] Secours, temps maximum, poussettes et joëlettes.
- [ ] Assureur responsabilité civile.
- [ ] Droit à l'image : durée et délai de traitement des demandes de retrait (voir [droit-a-l-image.md](droit-a-l-image.md)).
- [ ] Faire relire le règlement complet (FFA, comité départemental ou juriste).

### Vérifications finales

- [ ] Relire toutes les pages sur **mobile** et sur **ordinateur** (fautes, liens, images).
- [ ] Tester tous les liens : Instagram, e-mail, numéros de téléphone (3114, 15, 112), brochure Santé Psy Jeunes.
- [ ] Vérifier l'aperçu du site quand on partage le lien (WhatsApp, Instagram, Facebook). Prévoir une **image de partage** dédiée (logo ou visuel de la course).
- [ ] Faire tester le site par 2 ou 3 personnes extérieures au projet.

## 🟠 Important, mais peut suivre le lancement

Ces éléments ont déjà un affichage d'attente propre sur le site (boutons « Bientôt », emplacement de carte).

- [ ] **Lien d'inscription Perf Event** : à renseigner dans `src/config/site.ts` (`actions.registration.href`).
- [x] **Lien de don Monetico** : renseigné dans `src/config/site.ts` (`actions.donation.href`).
- [ ] Configurer chez Monetico la redirection vers `/dons/merci` après un don.
- [ ] Mention de **déduction fiscale** sur les dons : seulement si l'éligibilité de l'association est confirmée.
- [ ] **Tracés GPX** du 5 km et du 10 km, pour afficher la carte des parcours.
- [ ] Mettre en place **Decap CMS** pour que les 3 éditeurs puissent publier des articles (OAuth GitHub, comptes, 2FA).
- [ ] Ajouter un **deuxième owner** à l'organisation GitHub et à l'équipe Netlify.

## 🟢 Plus tard

- [ ] Logo avec fond (seule la version transparente a été fournie).
- [ ] Remettre l'onglet **Actualités** dans le menu quand il y aura plusieurs articles.
- [ ] Galerie photo après la course, newsletter : à décider.
- [ ] Lien vers la page de **résultats** Perf Event après la course (`src/config/site.ts`, `links.results`).
- [ ] Statistiques de visite sans cookies (Plausible ou Umami).
