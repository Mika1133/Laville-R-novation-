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

## État après extension fonctionnelle
- QR code SVG et vCard réels, activables après configuration du domaine et de l'identité publique.
- Schéma Supabase préparé dans docs/backend-schema.sql (non appliqué), réception de demandes avec Turnstile, contrôle du rôle administrateur, cookie HttpOnly, interface CRM/agenda/achats/brouillons. Backend désactivé par défaut.
- Gestion des médias avec import JPEG optimisé, stockage privé, consentement de publication, projection publique limitée aux images approuvées. Le flux réel n'a pas été testé sur Supabase. Vérifier les droits de publication et la suppression des métadonnées.
- Générateur PDF de brouillons avec téléchargement et partage natif, tests unitaires incluant la pagination. Les factures définitives et la conformité fiscale ne sont pas validées.
- Contrôles de compilation GitHub Actions réussis sur les versions intermédiaires. Le premier contrôle navigateur a signalé un débordement à 320 px sur /prestations ; correction de typographie et diagnostic détaillé ajoutés. Dernier contrôle à vérifier sur l'onglet Actions, sans déploiement.
- Manifeste web app et navigation professionnelle séparée, icône provisoire. Aucun cache de données privées ni synchronisation hors ligne.
- Points non vérifiés : photos réelles, rendu artistique en navigateur avec toutes les images, base de données, droits RLS, stockage, réservation externe, envois e-mail et émission fiscale. Ne pas publier avant validation.

## Contrôle de la candidate preview
GitHub Actions : https://github.com/Mika1133/Laville-R-novation-/actions/runs/47804565567
Compilation et tests unitaires réussis ; 50 contrôles largeur/page réussis (320,390,768,1024,1440 px), exploration de la maison, flip mobile, devis, urgence préremplie, téléchargement PDF et endpoints désactivés testés avec succès. Les 7 photos WebP et le lockfile ont été versionnés. Revue visuelle des captures desktop/mobile : titres lisibles, six cartes et bande urgence équilibrées, cadrages photographiques présents ; portrait et portfolio vides volontairement. Les photos de référence ne sont pas les chantiers du client. L'automatisation temporaire de versionnement des assets a été supprimée ; CI en lecture seule.
Candidate pour une PREVIEW Vercel, backend désactivé et noindex ; pas une version de production. Vérifier les animations en mouvement réel, Safari/iPhone, les visuels définitifs et le parcours complet avec Supabase avant toute publication commerciale. Aucun déploiement effectué à cette étape.
