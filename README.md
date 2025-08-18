# Portail Patient – Carnet de Suivi Médical

### Contexte
Ce projet est une interface front-end pour un carnet de suivi médical digitalisé destiné aux patients.
L’objectif est de permettre aux patients de :

Consulter leur historique médical

Visualiser leurs rendez-vous passés et à venir

Accéder à des recommandations de santé personnalisées

Le projet utilise des fichiers JSON locaux pour simuler les réponses d’une API. Aucune base de données réelle n’est nécessaire.

### Technologies

Next.js 14+ (App Router)

TypeScript

Tailwind CSS pour le style

Librairies légères : classnames, axios (facultatif)

### Structure du projet
/src
  /app
    page.tsx                 // Page d’accueil
    /rendez-vous/page.tsx    // Page des rendez-vous
    /dossier/page.tsx        // Page du dossier médical
    /recommandations/page.tsx // Page des recommandations santé
    layout.tsx               // Layout global avec Header/Footer
  /components
    Header.tsx
    Footer.tsx
    AppointmentCard.tsx
    HealthTipCard.tsx
    FilterTabs.tsx
  /data
    rendezvous.json
    dossier.json
    recommandations.json
  /styles
    globals.css

### Pages 

#### Accueil (/)
Message de bienvenue avec le prénom du patient (mock)
Aperçu du dernier rendez-vous
Aperçu d’une recommandation santé du jour

#### Mes Rendez-vous (/rendez-vous)
Liste des rendez-vous passés et à venir
Filtrage : Tous / À venir / Passés
Chaque item affiche : médecin, spécialité, date, lieu, statut

#### Dossier Médical (/dossier)
Liste des antécédents médicaux, allergies, traitements en cours
Sections réutilisables pour chaque type de donnée

#### Recommandations Santé (/recommandations)
Liste de conseils santé mockés
Catégories : Sommeil, Nutrition, Activité physique
Filtres ou onglets pour naviguer par catégorie

### Particularités techniques
- Les pages sont des Server Components async : les données JSON sont importées et utilisées directement dans les pages.
- Même si le test mentionne getStaticProps ou getServerSideProps, dans l’App Router moderne, ces fonctions ne sont plus nécessaires.
- On peut simuler le comportement SSG en important les fichiers JSON et en générant les pages au build.