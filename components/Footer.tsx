"use client";

import { useLocale, useTranslations } from "next-intl";
import Link from "next/link";
import { Shield } from "lucide-react";
import { LEGAL_READY } from "@/lib/legal";
import { APP_URL, DEMO_DOWNLOAD_URL, RELEASES_URL } from "@/lib/site";

export default function Footer() {
  const t = useTranslations("footer");
  const locale = useLocale();

  const year = new Date().getFullYear();

  const cols = [
    {
      title: t("product"),
      links: [
        { label: t("links.features"), href: "#features" },
        { label: t("links.pricing"), href: "#pricing" },
        { label: t("links.changelog"), href: RELEASES_URL },
      ],
    },
    {
      title: t("resources"),
      links: [
        { label: t("links.download"), href: DEMO_DOWNLOAD_URL },
        ...(APP_URL ? [{ label: t("links.online"), href: APP_URL }] : []),
        { label: t("links.contact"), href: "#contact" },
      ],
    },
  ];
  // Pages légales : proposées seulement une fois lib/legal.ts rempli.
  const legal = [
    { label: t("links.legalNotice"), href: `/${locale}/mentions-legales/` },
    { label: t("links.privacy"), href: `/${locale}/confidentialite/` },
  ];

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-4">
              <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                <Shield className="w-4 h-4 text-white" />
              </div>
              Riskless
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{t("tagline")}</p>
          </div>

          {/* Link columns */}
          {cols.map((col) => (
            <div key={col.title}>
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 mb-4">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-slate-400 hover:text-white transition-colors"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">
            © {year} Riskless. {t("rights")}
            {LEGAL_READY &&
              legal.map((l) => (
                <Link key={l.href} href={l.href} className="ml-4 hover:text-white transition-colors">
                  {l.label}
                </Link>
              ))}
          </p>
          <div className="flex items-center gap-1 text-slate-500 text-sm">
            <Shield className="w-3.5 h-3.5 text-secondary" />
            {t("builtFor")}
          </div>
        </div>
      </div>
    </footer>
  );
}
