// Réglages du site, fixés au moment du build (`next build`).
// Les variables NEXT_PUBLIC_* sont recopiées en dur dans le JavaScript envoyé au
// navigateur : elles doivent être écrites telles quelles (process.env.NEXT_PUBLIC_…),
// sinon Next.js ne les remplace pas. En production, elles viennent des variables
// GitHub du dépôt (APP_URL, CONTACT_EMAIL) via .github/workflows/deploy.yml.

/** Adresse de l'application en ligne. Vide : « Se connecter » et la démo en ligne sont masqués. */
export const APP_URL = (process.env.NEXT_PUBLIC_APP_URL ?? "").trim().replace(/\/+$/, "");

/** Adresse de contact. Vide : le formulaire est remplacé par un simple « Écrivez-nous ». */
export const CONTACT_EMAIL = (process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "").trim();

/** Dernière version de l'installeur de la démo Windows (dépôt public des versions). */
export const DEMO_DOWNLOAD_URL =
  "https://github.com/ISellFreeMoney/riskless-releases/releases/latest";

/** Historique des versions publiées. */
export const RELEASES_URL = "https://github.com/ISellFreeMoney/riskless-releases/releases";

/** Nom d'hôte de l'application (pour la barre d'adresse de l'aperçu), sinon null. */
export function appHost(): string | null {
  if (!APP_URL) return null;
  try {
    return new URL(APP_URL).host;
  } catch {
    return null;
  }
}
