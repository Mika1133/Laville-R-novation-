# Audit de conception — Matière & Lumière
Statut : revue statique des fichiers, sans compilation ni test navigateur. Ne pas publier avant validation.

## Direction approuvée
Ivoire / forêt profonde / terre cuite ; site éditorial desktop, navigation tactile mobile ; portrait réservé ; six cartes + urgence pleine largeur ; pas de numérotation décorative ; pas de nouveau logo.

## Changements codés
- Accueil, flip 3D, interactions clavier, parcours maison, FAQ, carte OpenStreetMap sur demande.
- Navigation mobile, formulaires devis / rendez-vous / questions à étapes avec validation.
- Carte de visite /connect, espace professionnel /pro, démonstration de facturation /pro/demo (sans données réelles).
- Brouillons multi-lignes, remises, TVA, acomptes, aperçu imprimable.

## Bloquants P0 avant prévisualisation de validation
- Fournir et intégrer des photographies locales autorisées : maison cohérente, toiture, six métiers. Les URL tierces actuelles ne sont pas vérifiées. Les rapprochements doivent cibler les zones réellement visibles.
- Compiler, contrôler les routes, les dépendances et la CSS, puis tester à 320, 390, 768, 1024 et 1440 px, clavier et réduction des animations. Vérifier la lisibilité et le PDF imprimé multi-page.
- Confirmer les coordonnées, le portrait et les informations légales. Ne pas présenter les exemples comme des chantiers du client.

## Bloquants P0 avant production
- Identifier un projet Supabase dédié, configurer Auth et un rôle administrateur non modifiable par l'utilisateur, RLS sur toutes les tables et stockage privé. Tester les accès anonymes et les refus inter-comptes.
- Connecter les demandes, le CRM, les messages, les créneaux réels et leur prévention de double réservation. Limiter les abus et vérifier la réception.
- QR code réel, vCard, partage volontaire des coordonnées, notification et synchronisation de l'agenda.
- Facturation : identité légale et régime fiscal, séquence de numéros transactionnelle, immutabilité après émission, avoirs, paiements et archivage, PDF définitif, envoi réel, factures fournisseurs et connexion à une plateforme agréée applicable.
- Ne pas considérer le prototype de facture comme un document fiscal ni comme un logiciel comptable conforme.
- SEO local et indexation après validation (noindex actuel volontaire).

## Déploiement
Aucun déploiement Vercel ou Lovable autorisé à ce stade. GitHub branche feature/matiere-lumiere-v2 ; main non modifiée. Ne pas utiliser l'agent IA Lovable.

## Revue statique supplémentaire : portfolio et motion
- Galerie de réalisations remplacée par de vrais emplacements configurables, sans villes ou projets inventés.
- Composition asymétrique sur desktop, grille équilibrée sur mobile. Déplacement horizontal limité au desktop, révélation alternée et zoom photo. Les animations respectent prefers-reduced-motion.
- PORTRAIT partagé entre accueil, entreprise et Connect. Emplacements HERO, HOUSE, CRAFT et PORTFOLIO centralisés dans lib/portfolio.js.
- Le chargement de photos réelles, les tests visuels, le focus de la visionneuse, le cadrage du parcours maison et la compilation restent à valider. Aucun déploiement effectué.
