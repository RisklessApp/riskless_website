import Link from "next/link";
import { ArrowLeft, Shield } from "lucide-react";

/** Valeur légale, ou repère visible tant qu'elle n'est pas renseignée dans lib/legal.ts. */
export function V({ value }: { value: string }) {
  return value ? <>{value}</> : <mark className="bg-amber-100 px-1 rounded">[à compléter]</mark>;
}

/** Mise en page commune des pages légales (en français, droit français). */
export default function LegalPage({
  locale,
  title,
  updatedOn,
  children,
}: {
  locale: string;
  title: string;
  updatedOn: string;
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-surface">
      <header className="bg-primary">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link href={`/${locale}/`} className="flex items-center gap-2 font-bold text-xl text-white">
            <span className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center">
              <Shield className="w-4 h-4 text-white" />
            </span>
            Riskless
          </Link>
          <Link
            href={`/${locale}/`}
            className="flex items-center gap-1.5 text-sm font-medium text-white/80 hover:text-white"
          >
            <ArrowLeft className="w-4 h-4" />
            {locale === "fr" ? "Retour au site" : "Back to the site"}
          </Link>
        </div>
      </header>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        {locale !== "fr" && (
          <p className="mb-6 text-sm text-muted bg-white border border-slate-200 rounded-xl px-4 py-3" lang="en">
            Legal information is provided in French, the language of the publisher.
          </p>
        )}
        <h1 className="text-3xl font-bold text-primary mb-2">{title}</h1>
        <p className="text-sm text-muted mb-10">Dernière mise à jour : {updatedOn}</p>
        <div className="space-y-8 text-slate-700 leading-relaxed [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-primary [&_h2]:mb-3 [&_a]:text-secondary [&_a]:font-medium [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_p+p]:mt-3">
          {children}
        </div>
      </article>
    </main>
  );
}
