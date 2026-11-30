# Site du Centre Hospitalier La Grâce (FOGRA, Muanda)

Site statique (HTML/CSS/JS, sans compilation) + Supabase pour les candidatures.

## Pages
- index.html : accueil · a-propos.html : histoire, mission, direction · services.html : 12 services
- service.html?id=… : fiche détaillée de chaque service · article.html?id=… : conseils santé (diabète, paludisme)
- contact.html : coordonnées + demande de rendez-vous en ligne
- carrieres.html : offres d'emploi, candidature en ligne avec CV, candidature spontanée
- suivi.html : suivi du dossier (numéro LG-AA-XXXXXX + e-mail)
- admin.html : espace RH (offres, candidatures + statuts + message au candidat, rendez-vous)

## Mode démonstration
Si `supabaseUrl` est vide dans js/config.js, tout fonctionne dans le navigateur (offres d'EXEMPLE, mot de passe admin « demo »). Le site est branché sur le projet Supabase « reaganmbumba's Project » (tables préfixées hg_, dossier hg-cv).

## Mise en ligne
1. Créer un projet Supabase, exécuter `supabase/schema.sql` dans l'éditeur SQL.
2. Créer le compte RH dans Authentication > Users, puis :
   `insert into admins (user_id) select id from auth.users where email = '...';`
3. Coller l'URL et la clé publique du projet dans `js/config.js`.
4. Héberger le dossier sur Vercel, Netlify ou tout hébergeur statique.

## Photos
Les photos de l'ancien site sont dans `assets/img/` (récupérées par l'action GitHub « Recuperer les photos », relançable à la main). Si un fichier manque, le site charge la photo depuis
l'ancien site chlagrace-fogra.com (voir la table dans `js/config.js`).
