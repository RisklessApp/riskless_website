"use client";

import { useTranslations } from "next-intl";

export default function Stats() {
  const t = useTranslations("stats");
  const items = t.raw("items") as { value: string; label: string }[];

  return (
    <section className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-white/60 text-sm font-semibold uppercase tracking-widest mb-12">
          {t("title")}
        </p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, i) => (
            <div key={i} className="text-center">
              <p className="text-4xl font-black text-secondary mb-2">{item.value}</p>
              <p className="text-white/60 text-sm">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
