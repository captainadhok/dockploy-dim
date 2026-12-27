# Dokploy Dim 🌑

Thème sombre **ardoise bleuté** pour l'interface de [Dokploy](https://dokploy.com), via un userscript Violentmonkey / Tampermonkey. Il remplace le thème Dark par défaut (gris presque noir, sans teinte) par la palette **Dim** de GitHub, en oklch — le format utilisé par Dokploy (Tailwind CSS v4).

## Installation

### Option A — depuis ce dépôt (mise à jour automatique)

Ouvrez [dokploy-dim.user.js](https://github.com/captainadhok/dockploy-dark/blob/main/dokploy-dim.user.js) puis cliquez sur **Raw** : Violentmonkey / Tampermonkey propose l'installation directement.

Ou collez cette URL dans la barre d'adresse :

```
https://raw.githubusercontent.com/captainadhok/dockploy-dark/main/dokploy-dim.user.js
```

### Option B — copier-coller

1. Violentmonkey → icône **+** → *Créer un nouveau script*
2. Remplacez tout le contenu par celui de [dokploy-dim.user.js](dokploy-dim.user.js), sauvegardez

> ⚠️ **À adapter :** le `@match` du script contient un domaine fictif (`https://your-dokploy-instance.com/*`). Remplacez-le par le domaine de votre instance Dokploy (ex. `https://panel.exemple.fr/*`), puis sauvegardez.

## Comment ça marche

- Le CSS injecté est scopé sur `html.dark` (la classe posée par le sélecteur de thème de Dokploy) : le mode clair et le mode System clair restent intacts, et la bascule entre thèmes fonctionne en direct, sans rechargement.
- Les terminaux, toasts et graphiques suivent automatiquement car ils consomment les mêmes variables CSS.
- Aucun appel réseau, aucune dépendance : le script ne fait qu'injecter une feuille de style.

## Palette

| Usage | Couleur | OKLCH |
| --- | --- | --- |
| Fond de page | `#22272e` | `oklch(0.271 0.0149 256.8)` |
| Cartes, popovers | `#2d333b` | `oklch(0.319 0.0165 255.6)` |
| Surfaces en creux, sidebar | `#1c2128` | `oklch(0.246 0.0153 256.8)` |
| Hover, chips, muted | `#3d444d` | `oklch(0.384 0.0179 254.7)` |
| Bordures d'inputs | `#444c56` | `oklch(0.413 0.0197 254.1)` |
| Texte principal | `#adbac7` | `oklch(0.783 0.0235 248.1)` |
| Texte secondaire | `#768390` | `oklch(0.604 0.025 248.2)` |
| Boutons primaires | `#cdd9e5` | `oklch(0.88 0.0211 248.1)` |
| Focus ring, sélection | `#539bf5` | `oklch(0.684 0.152 255.1)` |

Toutes les valeurs sont éditables en tête du script : tout le reste suit automatiquement.

## Limites

- C'est un userscript : il s'applique par navigateur (à installer sur chaque navigateur/appareil utilisés pour administrer le serveur).
- Si une future mise à jour de Dokploy renomme ses variables CSS, le script se désactivera silencieusement, sans rien casser : retour au thème d'origine.

## Licence

[MIT](LICENSE)
