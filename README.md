# Riskless — site vitrine

Site statique Next.js (export dans `out/`), en français et en anglais (`messages/fr.json`, `messages/en.json`).
Publié sur GitHub Pages par `.github/workflows/deploy.yml` à chaque push sur `master`.

```bash
npm ci
npm run dev     # http://localhost:3000/fr
npm run lint
npm run build   # → out/
```

## Réglages

Lus au moment du build (`lib/site.ts`). En production, ce sont des **variables du dépôt GitHub**
(Settings → Secrets and variables → Actions → onglet *Variables*), reprises par le workflow.
En local : `NEXT_PUBLIC_…=… npm run build`.

| Variable GitHub | Variable de build | Effet si vide | Effet si renseignée |
|---|---|---|---|
| `APP_URL` | `NEXT_PUBLIC_APP_URL` | « Se connecter » et la démo en ligne masqués ; le bouton principal propose la démo Windows | « Se connecter » et « Essayer la démo en ligne » mènent à l'application (l'écran de connexion propose la démo) |
| `CONTACT_EMAIL` | `NEXT_PUBLIC_CONTACT_EMAIL` | Le formulaire est remplacé par « Écrivez-nous » (sans adresse) et un lien vers la démo Windows | Le formulaire ouvre la messagerie du visiteur avec le message prérempli (`mailto:`) ; rien n'est envoyé ni stocké par le site |

Après modification d'une variable, relancer le workflow (onglet *Actions* → *Run workflow*) :
les valeurs sont figées dans le site au moment du build.

La démo Windows pointe vers la dernière version publiée du dépôt public `riskless-releases`.

## Contenu

Le site ne décrit que ce que l'application fait réellement. Avant d'ajouter une fonctionnalité,
un chiffre ou un témoignage, vérifier qu'il existe (application, démo, clients réels).

## Pages légales

`/fr/mentions-legales/` et `/fr/confidentialite/` lisent l'identité de l'éditeur dans `lib/legal.ts`.
Tant qu'un champ obligatoire (ou `CONTACT_EMAIL`) est vide, elles affichent « [à compléter] », ne sont
pas indexées et le pied de page ne les propose pas. La politique de confidentialité ne couvre que le
site vitrine (aucun cookie, aucune ressource tierce, police auto-hébergée par `next/font`).
