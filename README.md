# Thibaut Marie — Template Électricien

Template de site vitrine one-page destiné aux artisans électriciens. Il est conçu pour montrer immédiatement trois bénéfices : être trouvé localement sur Google, rassurer le visiteur et transformer la visite en appel ou en demande de devis.

**Démonstration :** https://electricien-pro.marie-thibaut2105.chatgpt.site

## Points forts

- présentation professionnelle et sobre ;
- appels à l'action visibles dès le premier écran ;
- bouton d'appel permanent sur smartphone ;
- services, zone d'intervention et réalisations ;
- démonstration du parcours recherche Google → contact ;
- avis clients, FAQ et formulaire de devis interactif ;
- responsive smartphone, tablette et ordinateur ;
- métadonnées SEO locales prêtes à personnaliser.

## Personnalisation

Les informations de démonstration se trouvent principalement dans :

- `app/page.tsx` : nom, téléphone, e-mail, services, communes, avis et textes ;
- `app/layout.tsx` : titre et description SEO ;
- `app/globals.css` : couleurs, mise en page et styles ;
- `public/favicon.svg` : favicon.

Rechercher les contenus entre crochets, comme `[Votre ville]`, pour repérer rapidement les données à remplacer.

## Lancer le projet

Prérequis : Node.js 22.13 ou version supérieure.

```bash
npm install
npm run dev
```

Pour générer la version de production :

```bash
npm run build
```

## Technologies

React, TypeScript, Tailwind CSS, composants Shadcn/Radix, Lucide Icons et Vinext.

## Photos de démonstration

Les visuels intégrés proviennent d'Unsplash et de Pexels. Avant de livrer le site à un artisan, il est recommandé de les remplacer par ses propres réalisations.
