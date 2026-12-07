# Laville Rénovation — Matière & Lumière
Site Next.js indépendant, direction artistique approuvée. GitHub est la source de vérité.

## Développement et contrôle
Node 22 : `npm ci && npm run dev`. `npm test` puis `npm run build`.
`npx playwright install chromium` puis `npm run test:browser` (après compilation).
GitHub Actions compile, teste et capture les écrans sans déployer. Le fichier package-lock.json est versionné. Les sept images WebP d’illustration sont locales ; les crédits sont dans public/images/editorial/CREDITS.md.

## Pages
Accueil, prestations, maison interactive, réalisations, entreprise, zone, contact, devis, rendez-vous, carte digitale et échange QR, Laville Pro et son éditeur de brouillons.

## Configuration privée (variables serveur, jamais dans le client)
- LAVILLE_SITE_URL=https://domaine-confirmé
- LAVILLE_PUBLIC_NAME, LAVILLE_PUBLIC_PHONE, LAVILLE_PUBLIC_EMAIL
- LAVILLE_SUPABASE_URL, LAVILLE_SUPABASE_PUBLISHABLE_KEY, LAVILLE_SUPABASE_SECRET_KEY
- LAVILLE_TURNSTILE_SITE_KEY, LAVILLE_TURNSTILE_SECRET_KEY (anti-spam)
- LAVILLE_ENABLE_BACKEND=false par défaut
- LAVILLE_ENABLE_PUBLIC_MEDIA=false par défaut

Utiliser EXCLUSIVEMENT une base dédiée. Examiner puis appliquer docs/backend-schema.sql dans ce projet, créer l'utilisateur de l'artisan avec app_metadata.laville_role=admin (jamais user_metadata), fermer l'inscription publique, vérifier toutes les politiques et l'anti-spam. Ne pas activer les variables avant validation. Les fichiers restent privés jusqu'à approbation explicite. L'accès professionnel vérifie le rôle côté serveur ; les demandes publiques ne peuvent pas lire les données.

## Limites de livraison
Les photos non fournies restent des emplacements ou des illustrations externes. Le logo reste provisoire/typographique. Le QR et la vCard dépendent des coordonnées et du domaine réels. Les rendez-vous sont des demandes à confirmer ; le calendrier externe n'est pas synchronisé.
Les documents générés sont des BROUILLONS, non des factures fiscales émises. L'émission, numérotation, archivage légal, envoi et réception électroniques, intégration plateforme agréée et pièces fournisseurs restent à finaliser après validation juridique et fiscale.
La base dédiée n'a pas été identifiée ; aucune migration ni aucun essai live n'a eu lieu. Ne pas mettre en production avant les tests d'intégration et l'audit visuel.

Aucun déploiement Vercel ou Lovable ; aucun agent IA Lovable.
