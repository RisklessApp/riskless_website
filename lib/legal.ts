// Identité de l'éditeur du site, pour les mentions légales (loi pour la confiance dans
// l'économie numérique, art. 6). À REMPLIR une fois la société immatriculée.
// Tant qu'un champ obligatoire est vide, les pages légales affichent « [à compléter] » et
// le pied de page ne les propose pas (elles restent consultables par leur adresse).
import { CONTACT_EMAIL } from "@/lib/site";

export const LEGAL = {
  /** Raison sociale, ou « Prénom Nom » pour un entrepreneur individuel. */
  companyName: "",
  /** Forme et capital, ex. « SAS au capital de 1 000 € » ou « Entrepreneur individuel ». */
  legalForm: "",
  /** Adresse du siège (ou de domiciliation). */
  address: "",
  /** Immatriculation, ex. « RCS Paris 123 456 789 » ou « SIRET 123 456 789 00012 ». */
  registration: "",
  /** Numéro de TVA intracommunautaire (vide si non assujetti). */
  vatNumber: "",
  /** Directeur ou directrice de la publication (le représentant légal en général). */
  publicationDirector: "",
  /** Date de dernière mise à jour des pages légales (texte libre). */
  updatedOn: "décembre 2026",
};

/** Hébergeur du site vitrine (GitHub Pages). */
export const SITE_HOST = {
  name: "GitHub, Inc. (service GitHub Pages)",
  address: "88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis",
  url: "https://github.com",
  privacyUrl:
    "https://docs.github.com/fr/site-policy/privacy-policies/github-general-privacy-statement",
};

/** Vrai quand tout ce que la loi exige est renseigné (contact compris). */
export const LEGAL_READY = Boolean(
  LEGAL.companyName &&
    LEGAL.legalForm &&
    LEGAL.address &&
    LEGAL.registration &&
    LEGAL.publicationDirector &&
    CONTACT_EMAIL,
);
