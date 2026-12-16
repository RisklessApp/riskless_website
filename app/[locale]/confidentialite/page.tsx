import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import LegalPage, { V } from "@/components/LegalPage";
import { LEGAL, LEGAL_READY, SITE_HOST } from "@/lib/legal";
import { CONTACT_EMAIL, DEMO_DOWNLOAD_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Politique de confidentialité — Riskless",
  robots: { index: LEGAL_READY },
};

type Props = { params: Promise<{ locale: string }> };

// Politique du SITE VITRINE uniquement. Les données traitées dans l'application relèvent du
// contrat de chaque client (accord de sous-traitance) et de sa propre politique.
export default function Confidentialite({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const contact = CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : <V value="" />;

  return (
    <LegalPage locale={locale} title="Politique de confidentialité" updatedOn={LEGAL.updatedOn}>
      <section>
        <p>
          Cette page concerne le site vitrine de Riskless. Les données saisies dans l&apos;application
          par nos clients sont encadrées par le contrat conclu avec chacun d&apos;eux.
        </p>
      </section>

      <section>
        <h2>Responsable du traitement</h2>
        <p>
          <V value={LEGAL.companyName} />, <V value={LEGAL.address} />. Contact : {contact}.
        </p>
      </section>

      <section>
        <h2>Ce que le site ne fait pas</h2>
        <ul>
          <li>aucun cookie, ni de mesure d&apos;audience, ni de publicité ;</li>
          <li>aucun contenu chargé depuis un autre site (polices et images sont servies par le site lui-même) ;</li>
          <li>aucun formulaire enregistré : le formulaire de contact ouvre seulement votre messagerie.</li>
        </ul>
      </section>

      <section>
        <h2>Les messages que vous nous envoyez</h2>
        <p>
          Lorsque vous nous écrivez, nous recevons votre nom, votre adresse e-mail, votre entreprise et le
          contenu de votre message. Ils servent uniquement à vous répondre et à suivre votre demande
          (base légale : mesures précontractuelles prises à votre demande, ou notre intérêt légitime à
          répondre aux prospects). Ils sont conservés au plus 3 ans après notre dernier échange, puis
          supprimés. Ils ne sont ni vendus ni cédés.
        </p>
      </section>

      <section>
        <h2>Hébergement du site et téléchargement de la démo</h2>
        <p>
          Le site est hébergé par {SITE_HOST.name}, aux États-Unis. Comme tout hébergeur, il enregistre
          dans ses journaux techniques l&apos;adresse IP des visiteurs, pour la sécurité du service. La démo
          Windows se télécharge depuis{" "}
          <a href={DEMO_DOWNLOAD_URL}>GitHub</a> dans les mêmes conditions. Voir la{" "}
          <a href={SITE_HOST.privacyUrl}>déclaration de confidentialité de GitHub</a>.
        </p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l&apos;accès à vos données, leur rectification, leur effacement, la
          limitation de leur traitement ou vous y opposer, en écrivant à {contact}. Nous répondons sous
          un mois. Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL
          (<a href="https://www.cnil.fr/fr/plaintes">cnil.fr/fr/plaintes</a>).
        </p>
      </section>
    </LegalPage>
  );
}
