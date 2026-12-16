"use client";

import { useTranslations } from "next-intl";
import {
  ClipboardList,
  LayoutDashboard,
  TriangleAlert,
  CheckSquare,
  ShieldAlert,
  FileText,
  QrCode,
  BookOpen,
  Building2,
} from "lucide-react";

const ICONS = [
  ClipboardList,
  LayoutDashboard,
  TriangleAlert,
  CheckSquare,
  ShieldAlert,
  FileText,
  QrCode,
  BookOpen,
  Building2,
];

const COLORS = [
  "bg-blue-50 text-blue-600",
  "bg-secondary/10 text-secondary",
  "bg-orange-50 text-orange-600",
  "bg-green-50 text-green-600",
  "bg-red-50 text-red-600",
  "bg-indigo-50 text-indigo-600",
  "bg-slate-100 text-slate-700",
  "bg-purple-50 text-purple-600",
  "bg-teal-50 text-teal-600",
];

export default function Features() {
  const t = useTranslations("features");
  const items = t.raw("items") as { title: string; desc: string }[];

  return (
    <section id="features" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-secondary/10 text-secondary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t("badge")}
          </span>
          <h2 className="text-4xl font-bold text-primary mb-4">{t("title")}</h2>
          <p className="text-muted text-lg">{t("subtitle")}</p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <div
                key={i}
                className="group p-6 rounded-2xl border border-slate-100 hover:border-secondary/30 hover:shadow-lg hover:shadow-secondary/5 transition-all duration-300 bg-white"
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center mb-4 ${COLORS[i % COLORS.length]}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-primary mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
