"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  TriangleAlert,
  CheckSquare,
} from "lucide-react";
import { appHost } from "@/lib/site";

const TAB_ICONS = [LayoutDashboard, ClipboardList, TriangleAlert, CheckSquare];

// Fake dashboard mockup content per tab
function DashboardMock() {
  return (
    <div className="p-6 space-y-4">
      <div className="grid grid-cols-4 gap-3">
        {[
          { label: "Total incidents", value: "47", bg: "bg-primary/5", text: "text-primary" },
          { label: "Ouverts", value: "8", bg: "bg-orange-50", text: "text-orange-600" },
          { label: "TF", value: "3.2", bg: "bg-blue-50", text: "text-blue-600" },
          { label: "Jours sans AT", value: "127", bg: "bg-green-50", text: "text-green-600" },
        ].map((k) => (
          <div key={k.label} className={`${k.bg} rounded-xl p-4`}>
            <p className={`text-2xl font-black ${k.text}`}>{k.value}</p>
            <p className="text-xs text-slate-500 mt-1">{k.label}</p>
          </div>
        ))}
      </div>
      <div className="bg-slate-50 rounded-xl p-4">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Évolution 12 mois</p>
        <div className="flex items-end gap-1.5 h-24">
          {[3, 5, 2, 7, 4, 6, 3, 8, 4, 5, 6, 4].map((v, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-sm"
              style={{
                height: `${(v / 8) * 100}%`,
                backgroundColor: i === 11 ? "#00B4D8" : "#0F2D5C",
                opacity: i === 11 ? 1 : 0.15 + i * 0.06,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function IncidentListMock() {
  const rows = [
    { ref: "INC-2025-047", title: "Chute de plain-pied — Zone B", sev: "MINEUR", status: "CLOS", color: "bg-green-100 text-green-700" },
    { ref: "INC-2025-046", title: "Exposition aux produits chimiques", sev: "MAJEUR", status: "EN COURS", color: "bg-orange-100 text-orange-700" },
    { ref: "INC-2025-045", title: "Presque incident — grue secteur 3", sev: "SIGNIFICATIF", status: "OUVERT", color: "bg-yellow-100 text-yellow-700" },
    { ref: "INC-2025-044", title: "Blessure main droite atelier", sev: "MAJEUR", status: "EN COURS", color: "bg-orange-100 text-orange-700" },
  ];
  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        {["Ouvert", "En cours", "Critique", "🚩 Focus org."].map((chip) => (
          <span key={chip} className="text-xs bg-slate-100 text-slate-600 px-3 py-1 rounded-full">
            {chip}
          </span>
        ))}
      </div>
      <div className="space-y-1">
        {rows.map((r) => (
          <div key={r.ref} className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50">
            <span className="text-xs font-mono text-slate-400 w-28">{r.ref}</span>
            <span className="text-sm text-slate-700 flex-1 truncate">{r.title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${r.color}`}>{r.sev}</span>
            <span className="text-xs text-slate-400">{r.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BirdMock() {
  const tiers = [
    { label: "Accidents graves", count: 1, ratio: 1, color: "#C62828", w: 20 },
    { label: "Accidents significatifs", count: 4, ratio: 10, color: "#E65100", w: 35 },
    { label: "Incidents avec dégâts", count: 12, ratio: 30, color: "#F9A825", w: 52 },
    { label: "Incidents mineurs", count: 18, ratio: 100, color: "#43A047", w: 68 },
    { label: "Presque incidents", count: 12, ratio: 600, color: "#1565C0", w: 100 },
  ];
  return (
    <div className="p-6 flex gap-6 items-center">
      <div className="flex-1 flex flex-col items-center gap-1">
        {tiers.map((t) => (
          <div
            key={t.label}
            className="flex items-center justify-center rounded-sm h-10 text-white text-xs font-semibold transition-all"
            style={{ width: `${t.w}%`, backgroundColor: t.color }}
          >
            {t.count}
          </div>
        ))}
      </div>
      <div className="w-44 space-y-1">
        {tiers.map((t) => (
          <div key={t.label} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: t.color }} />
            <span className="text-xs text-slate-600 leading-tight">{t.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ActionsMock() {
  const rows = [
    { title: "Formation gestes et postures", owner: "RH", date: "15/05", status: "EN COURS", pct: 60 },
    { title: "Signalétique zone chimique", owner: "HSE", date: "30/04", status: "EN RETARD", pct: 30 },
    { title: "Vérification EPI entrepôt", owner: "Logistique", date: "10/05", status: "OUVERTE", pct: 0 },
    { title: "Audit stockage produits", owner: "HSE", date: "20/05", status: "EN COURS", pct: 80 },
  ];
  const statusColor: Record<string, string> = {
    "EN COURS": "bg-blue-100 text-blue-700",
    "EN RETARD": "bg-red-100 text-red-700",
    "OUVERTE": "bg-slate-100 text-slate-600",
    "CLOS": "bg-green-100 text-green-700",
  };
  return (
    <div className="p-4 space-y-3">
      {rows.map((r) => (
        <div key={r.title} className="p-3 rounded-xl border border-slate-100">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-slate-800 flex-1 mr-4 truncate">{r.title}</span>
            <span className={`text-xs px-2 py-0.5 rounded-full ${statusColor[r.status]}`}>{r.status}</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-slate-100 rounded-full h-1.5">
              <div className="h-1.5 rounded-full bg-secondary" style={{ width: `${r.pct}%` }} />
            </div>
            <span className="text-xs text-slate-400">{r.owner} · {r.date}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

const MOCKS = [DashboardMock, IncidentListMock, BirdMock, ActionsMock];

export default function Demo() {
  const t = useTranslations("demo");
  const tabs = t.raw("tabs") as string[];
  const [active, setActive] = useState(0);
  const Mock = MOCKS[active];

  return (
    <section id="demo" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="inline-block bg-secondary/10 text-secondary text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            {t("badge")}
          </span>
          <h2 className="text-4xl font-bold text-primary mb-4">{t("title")}</h2>
          <p className="text-muted text-lg">{t("subtitle")}</p>
        </div>

        {/* Browser chrome mockup */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-800 rounded-t-2xl px-4 py-3 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex-1 bg-slate-700 rounded-md h-6 flex items-center px-3">
              <span className="text-slate-400 text-xs">{appHost() ?? t("preview")}</span>
            </div>
          </div>

          <div className="bg-white border border-t-0 border-slate-200 rounded-b-2xl overflow-hidden shadow-2xl shadow-slate-200/60">
            {/* App top bar */}
            <div className="bg-primary px-6 py-3 flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white/20 rounded" />
                <span className="text-white font-bold text-sm">Riskless</span>
              </div>
            </div>

            {/* Tab selector */}
            <div className="border-b border-slate-100 px-4 flex gap-1 bg-slate-50">
              {tabs.map((tab, i) => {
                const Icon = TAB_ICONS[i];
                return (
                  <button
                    key={tab}
                    onClick={() => setActive(i)}
                    className={`flex items-center gap-1.5 px-4 py-3 text-sm font-medium border-b-2 transition-all ${
                      active === i
                        ? "border-secondary text-secondary"
                        : "border-transparent text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Content */}
            <div className="min-h-64">
              <Mock />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
