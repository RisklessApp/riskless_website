import type { Metadata } from "next";
import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import LegalPage, { V } from "@/components/LegalPage";
import { LEGAL, LEGAL_READY, SITE_HOST } from "@/lib/legal";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Mentions légales — Riskless", robots: { index: LEGAL_READY } };

type Props = { params: Promise<{ locale: string }> };

export default function MentionsLegales({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return (
    <LegalPage locale={locale} title="Mentions légales" updatedOn={LEGAL.updatedOn}>
      <section>
        <h2>Éditeur du site</h2>
        <p>
          <V value={LEGAL.companyName} />, <V value={LEGAL.legalForm} />
          <br />
          Siège : <V value={LEGAL.address} />
          <br />
          Immatriculation : <V value={LEGAL.registration} />
          {LEGAL.vatNumber && (
            <>
              <br />
              TVA intracommunautaire : {LEGAL.vatNumber}
            </>
          )}
          <br />
          Contact :{" "}
          {CONTACT_EMAIL ? <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> : <V value="" />}
        </p>
        <p>
          Directeur ou directrice de la publication : <V value={LEGAL.publicationDirector} />
        </p>
      </section>

      <section>
        <h2>Hébergement</h2>
        <p>
          {SITE_HOST.name}
          <br />
          {SITE_HOST.address}
          <br />
          <a href={SITE_HOST.url}>{SITE_HOST.url}</a>
        </p>
        <p>
          L&apos;application Riskless proposée aux entreprises clientes est hébergée séparément ; son
          hébergeur est indiqué dans le contrat conclu avec chaque client.
        </p>
      </section>

      <section>
        <h2>Propriété intellectuelle</h2>
        <p>
          Les textes, visuels, logiciels et la marque Riskless présentés sur ce site sont protégés.
          Toute reproduction ou réutilisation sans autorisation écrite de l&apos;éditeur est interdite.
        </p>
      </section>

      <section>
        <h2>Données personnelles</h2>
        <p>
          Ce site ne dépose aucun cookie et ne mesure pas l&apos;audience. Voir la{" "}
          <Link href={`/${locale}/confidentialite/`}>politique de confidentialité</Link>.
        </p>
      </section>
    </LegalPage>
  );
}
